'use strict';
const NAME0 = '채현이', PHOTOS = false;
const $ = s => document.querySelector(s), stage = $('#stage');
// ── 저장되는 상태 ──
const S = { name: NAME0, hunger: 70, energy: 80, happy: 70, exp: 0, train: 0, voice: 'rounded', look: { ...DEFAULT_LOOK }, photos: {}, v: 2, t: Date.now(), needToilet: false };
let lsT = 0, db = null, assets = null, dirty = false; const DOC = 'game/state', LSK = 'mallang-chaehyun';
const hourNow = () => window.__hour ?? (new Date().getHours() + new Date().getMinutes() / 60);
const isNight = () => { const h = hourNow(); return h >= 0 && h < 8; };
function applySave(o) { if (!o) return; if (VOICES.some(v => v[0] === o.voice)) S.voice = Voice.name = o.voice; for (const k of ['name', 'hunger', 'energy', 'happy', 'exp', 'train', 't', 'needToilet']) if (typeof o[k] === typeof S[k]) S[k] = o[k]; if (o.look) for (const k in LOOKS) if (LOOKS[k].some(x => x[0] === o.look[k])) S.look[k] = o.look[k]; if (!o.v) S.look.hair = 'blk'; if (o.photos) S.photos = { ...o.photos }; const h = clamp((Date.now() - S.t) / 36e5, 0, 48); S.hunger = Math.max(20, S.hunger - h * 5); S.energy = clamp(S.energy + h * 6, 0, 100); S.happy = Math.max(35, S.happy - h * 1.5); S.t = Date.now(); }
let saving = false; async function save(force) { S.t = Date.now(); const o = JSON.parse(JSON.stringify(S)); try { localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) { } dirty = true; if (!force || !db || saving) return; saving = true; dirty = false; try { await db.doc(DOC).set(o); } catch (e) { dirty = true; } saving = false; }

// ── 장면 ──
const R3 = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, powerPreference: 'high-performance' });
R3.outputEncoding = THREE.sRGBEncoding; R3.toneMapping = THREE.ACESFilmicToneMapping; R3.toneMappingExposure = .93; R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#E3A5AE');
const cam = new THREE.PerspectiveCamera(40, .5, .1, 60);
const hemi = new THREE.HemisphereLight('#FFF6EA', '#D9A98A', .72); scene.add(hemi);
const sun = new THREE.DirectionalLight('#FFEFD6', 1.05); sun.position.set(3.5, 9, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 7, bottom: -5, near: 1, far: 26 }); sun.shadow.radius = 6; sun.shadow.normalBias = .03; scene.add(sun);
const fill = new THREE.DirectionalLight('#CFE0FF', .3); fill.position.set(-6, 4, 6); scene.add(fill);
const lamp = new THREE.PointLight('#FFB070', 0, 9, 2); lamp.position.set(-3.8, 2.6, -.8); scene.add(lamp);
const glow = new THREE.PointLight('#FFD9B0', 0, 4, 2); glow.position.set(3.1, 2.1, -1.5); scene.add(glow);
const RM = buildRoom(scene), C = new Character(); scene.add(C.root); C.root.position.set(0, 0, .75);
RM.setSky(hourNow()); Cat.init(scene);
let DIM = 0, dimT = 0;
function applyLight() { const n = hourNow() < 6.5 || hourNow() >= 18.5 ? .13 : 0, k = 1 - DIM * .62; hemi.intensity = (.72 - n) * k; sun.intensity = (1.05 - n * 1.4) * k; fill.intensity = .3 * k + DIM * .16; lamp.intensity = DIM * 1.5; hemi.color.set('#FFF6EA').lerp(new THREE.Color('#8D9BE0'), DIM * .75); }

// ── 튀어나오는 효과(하트·느낌표·음표…) ──
const FX = []; const fxGeo = {
  heart: () => { const m = new THREE.Mesh(heartGeo(), M(pick(['#FF5C7A', '#FF8FA6', '#F2466A']), { r: .35, em: '#FF3D66', ei: .18 })); m.scale.setScalar(.13); const g = grp(); g.add(m); return g; },
  bang: () => { const g = grp(), m = M('#FF5A48', { r: .35, em: '#FF3A28', ei: .3 }); for (const x of [-.09, .13]) { const a = add(g, new THREE.CylinderGeometry(.075, .04, .3, 14), m, x, .13, 0); a.rotation.z = -.12; ell(g, m, .075, .04, .075, x + .018, .28, 0); ell(g, m, .055, .055, .055, x - .03, -.12, 0); } return g; },
  note: () => { const g = grp(), m = M(pick(['#6C9BF2', '#F29BC4', '#8AD8A0'])); ell(g, m, .075, .055, .05); const s = cyl(g, m, .016, .016, .26, .062, .13, 0, 8); tube(g, m, [[.062, .26, 0], [.13, .2, 0], [.13, .13, 0]], .02, 8, 6); return g; },
  z: () => { const g = grp(), m = M('#8FA8F0', { em: '#6C86E8', ei: .4 }); tube(g, m, [[-.09, .1, 0], [.09, .1, 0]], .028, 4, 6); tube(g, m, [[.09, .1, 0], [-.09, -.1, 0]], .028, 4, 6); tube(g, m, [[-.09, -.1, 0], [.09, -.1, 0]], .028, 4, 6); return g; },
  drop: () => { const g = grp(); ell(g, M('#9AD8FF', { r: .12, op: .9, nb: 1 }), .045, .07, .045); return g; },
  star: () => { const g = grp(), sh = new THREE.Shape(); for (let i = 0; i < 8; i++) { const r = i % 2 ? .04 : .13, a = i * PI / 4 + PI / 2; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .02, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 }), M('#FFD75E', { em: '#FFC020', ei: .5 })); g.add(m); return g; },
  puff: () => { const g = grp(), m = M('#FFFFFF', { em: '#ffffff', ei: .25, nb: 1 }); for (const [x, y, r] of [[0, 0, .13], [.12, -.02, .09], [-.12, -.02, .1], [.03, .09, .09]]) { const b = ell(g, m, r, r, r, x, y, 0); b.castShadow = false; } return g; },
};
const headTop = (dy = .95) => { const p = V(0, dy, .1); C.skull.localToWorld(p); return p; };
function fx(k, p, v, life = 1.4, o = {}) { const g = fxGeo[k](); g.position.copy(p); scene.add(g); FX.push({ g, v, t: 0, life, s: o.s || 1, sway: o.sway || 0, grav: o.grav || 0, spin: o.spin || 0, ph: rand(0, 6) }); return g; }
const burst = (k, n, p, sp = 1.4, o = {}) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + rand(-.2, .2); fx(k, p.clone(), V(Math.cos(a) * sp * rand(.6, 1), Math.sin(a) * sp * rand(.5, .9) + .6, .5), rand(1, 1.7), { s: rand(.8, 1.4), grav: -.6, sway: .3, ...o }); } };
function stepFX(dt) { for (let i = FX.length; i--;) { const f = FX[i]; f.t += dt; if (f.t > f.life) { scene.remove(f.g); FX.splice(i, 1); continue; } f.v.y += f.grav * dt; f.g.position.addScaledVector(f.v, dt); f.g.position.x += Math.sin(f.t * 5 + f.ph) * f.sway * dt; f.g.rotation.z = Math.sin(f.t * 4 + f.ph) * .22; const u = f.t / f.life, pop = Math.min(1, f.t * 7); f.g.scale.setScalar(Math.max(.001, f.s * (pop + Math.sin(pop * PI) * .35) * (u > .75 ? (1 - u) * 4 : 1))); } }

// ── 말풍선 ──
const bub = $('#bubble'); let bubT = 0;
// 수다 줄 세우기: 한 줄이 끝나면 다음 줄
let chatQ = [], qT = 0, qChat = false, ownSay = false, quietT = 7, userT = 0, lastChain = null;
function ramble(lines, chat) { chatQ = lines.filter(Boolean).slice(); qChat = !!chat; qT = 0; stepChat(0); }
const gapOf = t => clamp(.95 + t.length * .075, 1.1, 2.6);
function stepChat(dt) {
  qT -= dt; userT += dt;
  if (chatQ.length) { if (qT > 0 || (Voice.speaking && qT > -3)) return; const t = chatQ.shift(); ownSay = true; say(t, chatQ.length ? 4 : 2.8, true); ownSay = false; Sound.pop(); C.boing(1); qT = gapOf(t); quietT = rand(3.5, 7); return; }
  const asleep = act && act.key === 'sleep'; if (asking || locked || asleep || selfieOn || touch || document.hidden || bubT > 0 || sheet.classList.contains('on')) return;
  if ((quietT -= dt) > 0) return; const c = pick(CHAINS.filter(x => x !== lastChain)); lastChain = c; ramble(c);
}
let lastSaid = ''; function say(t, d, chat) { if (!ownSay) { if (chatQ.length && act && !act.byUser) return; chatQ = []; } t = dots(t); lastSaid = t; if (!asking && chat !== 'quiet') Voice.say(t, chat); bub.textContent = t; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('on', 'pop'); bubT = d || clamp(1.8 + t.length * .09, 2.2, 7.5); }

// ── 행동 엔진: 각 행동은 제너레이터, 새 행동이 오면 바로 갈아타요 ──
let doneFlag = false, nightOver = false, patT = 0, buttT = 0; const throwDone = () => { doneFlag = true; }; // wait를 일찍 끝내기
let act = null, posture = 'floor', idleT = 1.2, lastAuto = '', pending = null, locked = false, hurry = false;
const STATUS = { idle: '뒹굴뒹굴 쉬는 중', study: '클로드로 편입영어 푸는 중', phone: '유튜브 보는 중', gloom: '단어 틀려서 우울한 중', music: '노래 듣는 중', petcat: '고양이랑 노는 중', dayselfie: '재혁이한테 보낼 셀카 찍는 중', eat: '냠냠 먹는 중', hoop: '훌라후프 하는 중', bounce: '탱탱볼 타는 중', nap: '낮잠 자는 중', night: '밤잠 자는 중', toilet: '화장실에 있는 중', react: '재혁이랑 노는 중', reply: '재혁이랑 얘기 중', mutter: '수다 떠는 중', tease: '재혁이 놀리는 중' };
const setStatus = k => { $('#status').textContent = STATUS[k] || k; S.actName = STATUS[k] || k; };
function run(name, gen, byUser, key = name) {
  if (locked) { pending = [name, gen, byUser, key]; if (!hurry) say('잠시만\n나 화장실'); hurry = true; return; }
  if (act) { act.gen.return(); act = null; } resetProps(); act = { name, gen, byUser, key }; setStatus(name); gen.next(); syncBtns();
}
function resetProps() { RM.table.visible = RM.bar.visible = false; hoop.visible = gball.visible = false; studying = false; sad = false; arms.visible = false; selfieOn = false; tubeOn = false; offProps(); C.eyes.half.scale.y = 1; C.heartHands.visible = false; C.glasses.visible = S.look.glasses; C.buttT = 0; C.zit.visible = false; C.hips.rotation.z = 0; $('#b-hug').classList.remove('want'); phone.visible = false; C.headphones.visible = false; RM.deskHp.visible = true; RM.blanketH = .45; RM.blanketX = .45; dimT = 0; C.face.mess = 0; bopping = false; camOff = 0; if (food) { scene.remove(food); food = null; } if (piece) { piece.parent && piece.parent.remove(piece); piece = null; } C.arm.R.end.visible = true; }
// 잠꼬대: 여기에 추가하면 더 중얼거려요
const SLEEP_TALK = ['흠냐 한정선..', '냠.. 공차 ..', '딸기케이쿠..', '재혁아..', '카페가쟈 ..', '냠냠.. 한입만더..', '엽떡.. 로제..', '흠냐.. 재혁아.. 카페가쟈 ..', '음냐.. 펄 추가..', '니뽕.. 내뽕..', '내꺼얌..', '뿌링클.. 소스추가..'];
let tubeOn = false, camOff = 0, food = null, piece = null, bopping = false, studying = false, studyT = 0;
const hoop = add(scene, new THREE.TorusGeometry(.6, .045, 12, 48), M('#FFD35E', { r: .4 })); hoop.visible = false; for (let i = 0; i < 6; i++) { const s = add(hoop, new THREE.TorusGeometry(.6, .049, 10, 8, .36), M('#FF7F9E', { r: .4 })); s.rotation.z = i * TAU / 6; }
const gball = grp(scene); ell(gball, M('#FF8FA6', { r: .35 }), .5, .5, .5); for (let i = -1; i <= 1; i++) { const t = add(gball, new THREE.TorusGeometry(Math.sqrt(.25 - i * i * .04), .014, 6, 40), M('#F0708E'), 0, i * .2, 0); t.rotation.x = PI / 2; } gball.visible = false;
const phone = grp(C.tilt); { box(phone, '#23222A', .56, .29, .045, 0, 0, 0, .03); box(phone, '#5C86A8', .13, .1, .02, .17, .06, .03, .02); for (const y of [.035, .085]) { const l = ell(phone, M('#15151B', { r: .2 }), .022, .022, .012, .17, y, .042); } ell(phone, M('#4B4A55'), .03, .03, .006, -.05, 0, .024); } phone.visible = false;
function* wait(t, fn) { let e = 0; while (e < t) { const dt = yield; e += dt; fn && fn(e, dt); if (doneFlag) { doneFlag = false; return; } } }
const root = C.root;
const angTo = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
function* turn(y, t = .28) { const a = root.rotation.y, d = angTo(a, y); if (Math.abs(d) < .02) return; yield* wait(t, e => { root.rotation.y = a + d * Math.min(1, e / t) ** .6; }); }
function* hop(x, y, z, yaw, t = .42, h = .55) { const p = root.position.clone(), a = root.rotation.y, d = angTo(a, yaw); C.sqV += 2; Sound.boing(); yield* wait(t, e => { const u = Math.min(1, e / t); root.position.set(p.x + (x - p.x) * u, p.y + (y - p.y) * u + Math.sin(u * PI) * h, p.z + (z - p.z) * u); root.rotation.y = a + d * u; }); C.sqV += 3; }
const EXIT = { bed: [-2.3, .1], chair: [1.3, .2] };
function* stand() { C.reset(); if (posture !== 'floor') { const [x, z] = EXIT[posture] || [0, .75]; posture = 'floor'; yield* hop(x, 0, z, 0, .38); } else if (root.position.y > .01) yield* hop(root.position.x, 0, root.position.z, 0, .2, .1); }
function* walk(x, z, sp = 1.9) {
  yield* stand(); const p = root.position, dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < .08) return;
  yield* turn(Math.atan2(dx, dz), .2); let t = 0, n = 0; C.rate = 16; C.handK = 22; const u = [dx / d, dz / d], sx = p.x, sz = p.z, f = sp * 3.1;
  yield* wait(d / sp, e => { const q = Math.min(1, e * sp / d); p.x = sx + dx * q; p.z = sz + dz * q; const w = e * f, s = Math.sin(w), c = Math.cos(w); C.T.FL.set(-.17, .08 + Math.max(0, c) * .2, s * .27); C.T.FR.set(.17, .08 + Math.max(0, -c) * .2, -s * .27); C.hands(-.5, .2, -s * .28, .5, .2, s * .28); C.T.hy = .58 + Math.abs(c) * .05; C.T.sway = s * .06; C.T.lean = sp > 3 ? .22 : .05; if (Math.floor(w / PI) > n) { n++; Sound.step(); } });
  C.reset();
}
function sit(kind) { const T = C.T; if (kind === 'floor') { T.hy = .27; T.knee = 1; T.FL.set(-.3, .1, .48); T.FR.set(.3, .1, .48); } if (kind === 'long') { T.hy = .27; T.knee = .25; T.FL.set(-.24, .13, .56); T.FR.set(.24, .13, .56); } if (kind === 'chair') { T.hy = 1.02 / K; T.FL.set(-.2, .58, .5); T.FR.set(.2, .58, .5); } }
const gain = (o, x = 0) => { const l0 = level(); for (const k in o) S[k] = clamp(S[k] + o[k], 0, 100); S.exp += x; const l1 = level(); if (l1 > l0) { Sound.up(); burst('star', 10, headTop(.4), 2); setTimeout(() => gsay(`레벨 ${l1}\n나 더 예뻐져써`), 2600); } hud(); save(); };
const level = () => Math.floor(Math.sqrt(S.exp / 12)) + 1;
const FC = [0, .75]; // 방 가운데

let sad = false, chatHold = 0; const gsay = (t, d) => { if (!asking && performance.now() > chatHold) say(t, d || 2.8); };
// 안아주는 흰 팔
const arms = grp(scene); arms.visible = false; let hugU = 0, hugS = 0; const ARM_N = 150, ARM_G = new THREE.SphereGeometry(1, 14, 10), armMat = M('#FFFFFF', { em: '#FFF4EC', ei: .16, rim: .2 });
const armSet = [-1, 1].map(s => { const im = new THREE.InstancedMesh(ARM_G, armMat, ARM_N); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; arms.add(im); const h = grp(arms); ell(h, armMat, .21, .25, .15); for (let i = -1; i <= 1; i++) ell(h, armMat, .07, .13, .075, i * .115, .22 - Math.abs(i) * .02, .01); const t = ell(h, armMat, .07, .13, .07, s * .2, .02, .04); t.rotation.z = -s * .7; return { s, im, h }; });
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V();
function setArms(u, sq) { for (const { s, im, h } of armSet) { const k = 1 - sq * .1, c = new THREE.CatmullRomCurve3([V(s * 1.7, -.5, 4.2), V(s * 1.55, .35, 2.7), V(s * 1.2 * k, .92, 1.45), V(s * .86 * k, 1.12 + s * .1, .55), V(s * .74 * k, 1.16 + s * .1, -.1), V(s * .42, 1.18 + s * .1, -.52), V(-s * .12, 1.18 + s * .1, -.6)]), U = .12 + u * .88; for (let i = 0; i < ARM_N; i++) { const t = i / (ARM_N - 1) * U, p = c.getPoint(t), r = .235 - t * .06; _m.compose(p, _q, _s.set(r, r, r)); im.setMatrixAt(i, _m); } im.instanceMatrix.needsUpdate = true; const e = c.getPoint(U), d = c.getTangent(U); h.position.copy(e).addScaledVector(d, .12); h.quaternion.setFromUnitVectors(V(0, 1, 0), d); } }
// 셀카: 폰 위치의 카메라로 방을 한 번 더 그려서 사진으로 만들어요
let selfieOn = false, lastSelfie = 0; 
const SELFIES = [ // 전부 침대에 누워 이불 덮고 찍는 셀카
  { id: 'wink', eyes: 'wink', mouth: 'grin', roll: .45, cap: '재혁이 먼저장' },
  { id: 'heart', eyes: 'open', mouth: 'smile', roll: .55, heart: true, far: true, dark: .45, clip: true, cap: '사랑해에' },
  { id: 'duck', eyes: 'half', mouth: 'duck', roll: .25, cap: '나 이제 잔다' },
  { id: 'pillow', eyes: 'half', mouth: 'smirk', roll: .62, clip: true, cap: '재혁이 사랑해', film: true },
  { id: 'dark', eyes: 'open', mouth: 'flat', roll: .85, dark: .75, close: true, clip: true, cap: '오늘도 고생해써' },
  { id: 'blanket', eyes: 'open', mouth: 'smile', roll: .3, cover: true, cap: '재혁이 보고싶다' },
  { id: 'happy', eyes: 'happy', mouth: 'smile', roll: -.35, cap: '잘자아' },
];
let shots = [], lastPose = '', dayUsed = [];
function snapSelfie(q, small) {
  let sc = new THREE.PerspectiveCamera(58, W / H, .1, 40); C.root.updateMatrixWorld(true); const ph = phone.visible;
  if (q.food) { sc = new THREE.PerspectiveCamera(40, W / H, .1, 40); sc.position.set(.1, 3.3, 2.1).multiplyScalar(Math.max(1, .5 / cam.aspect) * .92); sc.lookAt(0, .62, .05); }
  else if (q.day) { const f = V(0, q.mirror ? -.32 : -.12, 0); C.skull.localToWorld(f); const d = (q.d || (q.close ? 2.15 : q.mirror ? 3.7 : 2.6)) * Math.max(1, .5 / cam.aspect), a = PI / 2 + (q.roll || 0) * .5; sc.up.set(Math.cos(a), Math.sin(a), 0); sc.position.set(f.x + (q.mirror ? 0 : .35), f.y + (q.ay ?? (q.mirror ? .1 : .45)), f.z + d); sc.lookAt(f.x + (q.ax || 0), f.y, f.z); }
  else { const f = q.heart ? V(0, .02, .3) : V(0, -.22, 0); C.skull.localToWorld(f); const a = Math.atan2(Math.cos(C.P.rz), -Math.sin(C.P.rz)) - q.roll, d = (q.close ? 2.15 : q.far ? 3.1 : 2.75) * Math.max(1, .5 / cam.aspect); sc.up.set(Math.cos(a), Math.sin(a), 0); sc.position.set(f.x + .12, f.y + .22, f.z + d); sc.lookAt(f.x + (q.close ? 0 : .12), f.y + (q.cover ? .02 : -.02), f.z); }
  sc.updateMatrixWorld(); phone.visible = !!q.mirror; if (q.warp) { C.openEyes.forEach(e => e.scale.set(2.1, 2.1, 1.3)); C.mouths.duck.scale.set(3.1, 3.3, 1.5); C.mouths.duck.position.y = -.33; } const hid = FX.map(f => f.g).filter(g => g.visible); hid.forEach(g => g.visible = false);
  const k = [hemi.intensity, sun.intensity, lamp.intensity, fill.intensity], L = 1 - (q.dark || (q.day ? .06 : .22)); hemi.intensity = .85 * L; sun.intensity = 1.05 * L; lamp.intensity = q.dark ? 0 : .7; fill.intensity = q.dark ? .5 : .25; R3.render(q.food ? bingsuScene() : scene, sc); if (q.warp) { C.openEyes.forEach(e => e.scale.set(1.08, 1.12, 1.08)); C.mouths.duck.scale.setScalar(1); C.mouths.duck.position.y = -.27; }
  const src = R3.domElement, w = Math.min(src.width, src.height * .75), h = w / .75, cv = document.createElement('canvas'), X = cv.width = small ? 420 : 720, Y = cv.height = X / .75, g = cv.getContext('2d'); g.save(); g.translate(X, 0); g.scale(-1, 1); // 셀카는 좌우 반전
  if (q.film) { g.fillStyle = '#0B0B0C'; g.fillRect(0, 0, X, Y); const b = X * .92; g.drawImage(src, (src.width - w) / 2, (src.height - w) / 2 - h * .02, w, w, X * .04, Y * .1, b, b); } else g.drawImage(src, (src.width - w) / 2, (src.height - h) / 2, w, h, 0, 0, X, Y); g.restore();
  if (q.dark) { const v = g.createRadialGradient(X / 2, Y / 2, X * .2, X / 2, Y / 2, X * .85); v.addColorStop(0, 'rgba(8,8,20,0)'); v.addColorStop(1, 'rgba(8,8,20,.7)'); g.fillStyle = v; g.fillRect(0, 0, X, Y); }
  if (q.film) { g.fillStyle = '#F2A33A'; g.font = `${X * .026}px Jua, sans-serif`; g.textAlign = 'left'; g.fillText('▶ 12A', X * .05, Y * .075); g.textAlign = 'right'; g.fillText('재혁 400', X * .95, Y * .075); }
  if (q.big2) { g.save(); g.fillStyle = '#fff'; g.font = `${X * .085}px Jua, sans-serif`; g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 10; g.fillText(q.cap, X * .2, Y * .3); g.restore(); } else if (q.big) { g.save(); g.translate(X * .27, Y * .2); g.rotate(-.08); g.fillStyle = '#fff'; g.fillRect(-X * .1, -X * .07, X * .2, X * .14); g.fillStyle = '#1d1a1a'; g.font = `${X * .1}px Jua, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.cap, 0, X * .006); g.restore(); } else if (q.cap) { g.font = `${X * .052}px Jua, sans-serif`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = q.film ? 0 : 10; if (!q.film) { g.lineWidth = X * .012; g.lineJoin = 'round'; g.strokeStyle = 'rgba(40,40,60,.55)'; g.strokeText(q.cap, X / 2, Y * .83); } g.fillText(q.cap, X / 2, q.film ? Y * .87 : Y * .83); }
  hid.forEach(g => g.visible = true); phone.visible = q.day ? ph : true; [hemi.intensity, sun.intensity, lamp.intensity, fill.intensity] = k; return cv;
}
function flash() { const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); Sound.shutter(); }
function* shoot(q, hold) { // 사진 한 장, 또는 1.6초짜리 움직이는 셀카
  shots = []; let n = 0; if (q.clip) { Sound.ding(); yield* wait(1.6, e => { hold(e); if (e >= n * .13 && shots.length < 12) { n++; shots.push(snapSelfie(q, true)); } if (!q.do && q.eyes !== 'happy') C.face.eyes = e > .7 && e < .88 ? 'happy' : q.eyes; }); if (!q.do) C.face.eyes = q.eyes; } else { shots = [snapSelfie(q)]; flash(); yield* wait(.8, hold); }
}
let dmT = 0; function drawSelfie(el, w) { const n = shots.length; if (!n) return; if (el.width !== w) { el.width = w; el.height = w / .75; } const p = n > 1 ? Math.floor(performance.now() / 130) % (n * 2 - 2) : 0; el.getContext('2d').drawImage(shots[p < n ? p : n * 2 - 2 - p], 0, 0, el.width, el.height); }
function stepSelfie() { if (shots.length < 2) return; if ($('#dm').classList.contains('on')) drawSelfie($('#dmc'), 240); if (sheet.classList.contains('on') && !$('#p-selfie').hidden) drawSelfie($('#sv'), 720); }
let GAL = [], unseen = 0, shotText = '';
function sendSelfie(text = '재혁아 잘자 사랑해❤️', keep = 14) {
  shotText = text; drawSelfie($('#dmc'), 240); $('#dmn').textContent = S.name; $('#dmk').textContent = shots.length > 1 ? '동영상을 보냈어요' : '사진을 보냈어요'; $('#dmt').textContent = text; $('#dm').classList.add('on'); clearTimeout(dmT); dmT = setTimeout(() => $('#dm').classList.remove('on'), keep * 1000); Sound.ding();
  const n = shots.length, f = (n > 1 ? [0, 1, 2, 3].map(i => shots[Math.round(i / 3 * (n - 1))]) : shots).map(s => { const c = document.createElement('canvas'); c.width = 420; c.height = 560; c.getContext('2d').drawImage(s, 0, 0, 420, 560); return c; });
  GAL.unshift({ f, text }); GAL.length = Math.min(GAL.length, 12); unseen++; syncGal();
}
function syncGal() { const b = $('#b-gal'), i = b.querySelector('i'); b.hidden = !GAL.length; i.hidden = !unseen; i.textContent = Math.min(unseen, 99); }
function openGal(k = 0) { // 받은 셀카 모아보기
  const g = GAL[k]; if (!g) return; unseen = 0; syncGal(); $('#dm').classList.remove('on'); shots = g.f; $('#sn').textContent = S.name; $('#smt').textContent = g.text; const w = $('#gal'); w.textContent = ''; $('#gh').hidden = GAL.length < 2;
  if (GAL.length > 1) GAL.forEach((q, i) => { const b = document.createElement('button'), c = document.createElement('canvas'); b.type = 'button'; b.setAttribute('aria-label', q.text.replace(/\n/g, ' ')); b.setAttribute('aria-pressed', i === k); c.width = 150; c.height = 200; c.getContext('2d').drawImage(q.f[0], 0, 0, 150, 200); b.append(c); b.onclick = () => openGal(i); w.append(b); }); openSheet('p-selfie'); drawSelfie($('#sv'), 720);
}
const A = {
  * idle() { yield* stand(); yield* turn(0); const k = pick(['wave', 'stretch', 'look', 'sit']); C.expr('open', 'smile');
    if (k === 'wave') { say(pick(['재혁아 여기봥', '오늘 뭐하징', '티원~', '재혁이 뭐하징', '재혁이 보고싶당', '공차 먹고싶당'])); yield* wait(2.4, e => { C.hands(-.53, .16, .1, .72, 1.0 + Math.sin(e * 11) * .1, .25); C.T.hZ = Math.sin(e * 5) * .07; }); }
    else if (k === 'stretch') { C.expr('happy', 'o'); yield* wait(2.6, e => { C.hands(-.55, 1.45, -.1); C.T.sway = Math.sin(e * 2.2) * .22; C.T.hy = .61; }); }
    else if (k === 'look') yield* wait(3, e => { C.T.hY = Math.sin(e * 2.1) * .6; C.T.hZ = Math.sin(e * 2.1) * .08; });
    else { sit('floor'); C.hands(-.3, .72, .42, .5, .02, .2); C.T.hZ = .12; C.expr('half', 'flat'); yield* wait(5); } C.reset(); yield* wait(.4); },
  * eat(k) {
    const F = FOODS[k], cx = clamp(root.position.x, -.6, .5); yield* walk(cx, .2, 2.6); yield* turn(0); const tz = 1.2; RM.table.position.set(cx, 0, tz); RM.table.visible = true; RM.table.scale.setScalar(.01); Sound.pop(); fx('puff', V(cx - .5, .4, tz + .2), V(-.3, .3, 0), .5); fx('puff', V(cx + .5, .4, tz + .2), V(.3, .3, 0), .5);
    const mk = F.make(); food = mk.g; food.position.set(cx, .47, tz); food.scale.setScalar(.01); scene.add(food); sit('floor'); C.expr('happy', 'grin'); say(F.hi);
    C.hands(-.45, .75, .3); yield* wait(1.1, e => { const s = Math.min(1, e * 4), b = s + Math.sin(s * PI) * .25; RM.table.scale.setScalar(b * .88); food.scale.setScalar(Math.min(1, Math.max(.01, (e - .15) * 4))); });
    C.handK = 12; const n = Math.min(5, mk.parts.length); let left = [...mk.parts];
    for (let i = 0; i < n; i++) {
      C.T.lean = .22; C.T.hX = .12; C.expr('open', 'open'); const src = left.pop(); C.handW('R', V(cx + .18, .84, tz - .2)); C.handW('L', V(cx - .46, .58, tz - .28)); yield* wait(.45);
      src.visible = false; piece = F.bite(); piece.position.set(0, -.12, .02); piece.scale.setScalar(.95); C.arm.R.end.add(piece); Sound.pop(); C.T.lean = .08; C.T.hX = 0;
      yield* wait(.5, () => { const m = V(.16, -.2, .98); C.skull.localToWorld(m); C.handW('R', m); }); F.slurp ? Sound.slurp() : 0; yield* wait(F.slurp ? .4 : .12, (e) => { piece && piece.scale.setScalar(Math.max(.1, .95 - e * 2)); });
      C.arm.R.end.remove(piece); piece = null; C.boing(1.2); C.hands(-.45, .5, .4, .42, .5, .42); C.expr('happy', 'chew', { puff: 1, blush: .55 }); let c = 0; yield* wait(1.15, e => { const s = Math.sin(e * 17); C.face.puff = .75 + s * .4; C.T.hZ = Math.sin(e * 8.5) * .05; if (Math.floor(e * 5) > c) { c++; Sound.chew(); } }); if (i === 1) say(pick(F.say));
    }
    C.expr('happy', 'grin', { blush: .6 }); C.hands(-.2, .32, .45); say(pick(F.end)); if (F.hot) { C.expr('squeeze', 'tongue', { blush: 1.1 }); fx('drop', headTop(.6), V(.5, 1, .4), .9, { grav: -4 }); fx('drop', headTop(.6), V(-.5, 1, .4), .9, { grav: -4 }); } burst('heart', 4, headTop(.5), .9); gain({ hunger: 38, happy: 6 }, 9); S.needToilet = true; yield* wait(1.8, e => { C.T.sway = Math.sin(e * 5) * .06; }); },
  * hoop() { // 훌라후프
    const cx = clamp(root.position.x, -.4, .4); yield* walk(cx, .75, 2.4); yield* turn(0); hoop.visible = true; Sound.pop(); say(pick(['훌라후프 한당!!', '돌려돌려~'])); C.expr('happy', 'grin', { blush: .5 }); C.rate = 20; let n = 0; const N = 12, sp = 6.5;
    yield* wait(N * TAU / sp, e => { const w = e * sp, s = Math.sin(w), c = Math.cos(w); C.T.hx = -s * .1; C.T.sway = s * .07; C.T.lean = -c * .06; C.T.hZ = -s * .08; C.hands(-.82, 1.02 + c * .04, .1, .82, 1.02 - c * .04, .1); hoop.position.set(cx + s * .13, .68 * K + Math.sin(w * .5) * .02, .75 + c * .13); hoop.rotation.set(PI / 2 + c * .1, s * .1, 0); hoop.scale.setScalar(Math.min(1, .3 + e * 3)); if (w / TAU > n + 1) { n++; Sound.wiggle(); if (n % 5 === 0) say(n + '!', 1); if (n > 6) { C.expr('squeeze', 'grin', { blush: .7 }); fx('drop', headTop(.6), V(rand(-.8, .8), 1.1, .5), .8, { grav: -4 }); } } });
    hoop.visible = false; fx('puff', V(cx, .6, 1.4), V(0, .4, .2), .6, { s: 1.6 }); C.reset(); yield* workoutEnd(); },
  * bounce() { // 탱탱볼 타기
    const cx = clamp(root.position.x, -.4, .4), z = .8, Rb = .5; yield* walk(cx, z, 2.4); yield* turn(0); say(pick(['나를 표현할 수 있는 단어\n탱탱볼!', '탱탱볼 탄당!!'])); C.expr('happy', 'grin', { blush: .55 }); C.T.hy = .4; yield* wait(.3); C.sqV += 3; gball.visible = true; Sound.pop(); let n = 0; C.rate = 18; C.handK = 22;
    yield* wait(9, e => { const w = e * 5.6, h = Math.abs(Math.sin(w)), q = Math.max(0, 1 - h * 4) * .16, up = Math.min(1, e * 5) * h * .55; gball.position.set(cx, up + Rb * (1 - q), z); gball.scale.set(1 + q * .6, 1 - q, 1 + q * .6); gball.rotation.y = Math.sin(e) * .4; root.position.y = Math.min(1, e * 5) * (up + Rb * 2 * (1 - q) - .16); C.T.hy = .27; C.T.knee = .7; C.T.FL.set(-.38, -.22 + h * .16, .42); C.T.FR.set(.38, -.22 + h * .16, .42); C.hands(-.6, .75 + h * .4, .2); C.T.hZ = Math.sin(w * .5) * .1; if (w / PI > n + 1) { n++; Sound.boing(); C.sqV -= 1.6; if (n % 4 === 0) fx('star', headTop(.4).add(V(rand(-.8, .8), 0, 0)), V(rand(-.4, .4), .8, .2), 1.1); if (n === 7) say('탱! 탱! 탱!', 1.6); } });
    gball.visible = false; root.position.y = .5; C.reset(); yield* hop(cx, 0, .95, 0, .3, .2); yield* workoutEnd(); },
  * study() {
    yield* toChair(); studying = true; studyT = Math.floor(Math.random() * PROBLEMS.length) * PT; C.expr('open', 'flat'); const T = C.T; T.hX = .06; T.hY = .1; T.lean = .14; say('클로드야 이거 뭔뜻이양'); let ph = 0, kt = 0; const n = 3;
    yield* wait(PT * n - .2, (e, dt) => { studyT += dt; const u = studyT % PT, typing = u < 2.4; C.hands(-.4, .44 + (typing ? Math.max(0, Math.sin(e * 15)) * .035 : 0), .56, .38, .44 + (typing ? Math.max(0, Math.cos(e * 15)) * .035 : 0), .56); T.hZ = Math.sin(e * .9) * .05; if (typing && (kt += dt) > .16) { kt = 0; Sound.key(); }
      const p = u < 2.4 ? 0 : u < 3.8 ? 1 : u < 7 ? 2 : 3; if (p !== ph) { ph = p; if (p === 1) C.expr('open', 'o'); if (p === 2) { C.expr('half', 'flat'); if (Math.random() < .6) say(pick(['단어 너무 어려웡', '아니\n이거 외웠는디', '짬날때마다 공부해야대', '재혁이는 수학하고있겠징'])); } if (p === 3) { C.expr('happy', 'grin'); C.boing(1.6); fx('star', headTop(.4), V(-.4, .8, .3), 1.1); say(pick(['아하!!', '클로드 진짜 똑똑해', '나 천재얌 (당당)', '다음문제 얼렁'])); } if (p === 0) C.expr('open', 'flat'); }
      S.energy = Math.max(0, S.energy - dt * .12); });
    C.expr('happy', 'grin'); say(`${n}문제 풀어써!!\n칭찬해줭`); burst('star', 5, headTop(.4), 1.2); gain({ happy: 2 }, 8); yield* wait(2); if (Math.random() < .35) yield* A.gloom(); },
  * phone() { // 유튜브 보기
    yield* walk(rand(-.3, .3), .75); yield* turn(0); sit('long'); phone.visible = true; Sound.pop(); say(pick(['유튜브봐야지~', '먹방 하나만 봐야징'])); C.handK = 18; tubeOn = true; C.expr('open', 'smile'); const L = [['헐 맛있겠당', ['wide', 'o']], ['ㅋㄱㅋㅅㅋㅅㅋㄱㅋㄱ', ['happy', 'grin']], ['아니 나도 먹고싶당', ['half', 'chew']], ['재혁이한테 링크 보내야징', ['happy', 'smile']], ['이거 재혁이랑 가야대', ['open', 'grin']]].sort(() => Math.random() - .5); let k = 0;
    yield* wait(rand(15, 21), e => { const s = Math.sin(C.time * 1.6) * .04; C.hands(-.28, .64 + s * .4, .6, .28, .64 + s * .4, .6); C.T.hX = .16; C.T.sway = s; if (k < L.length && e > 3 + k * 4.2) { const q = L[k++]; C.expr(q[1][0], q[1][1], { blush: .5 }); C.boing(1.2); say(q[0], 2.6); } }); tubeOn = false; phone.visible = false; gain({ happy: 5 }, 4); C.reset(); C.expr('happy', 'smile'); yield* wait(.5); },
  * gloom() { // 문제 많이 틀려서 시무룩 → 안아주면 풀려요
    yield* stand(); yield* walk(0, .75, 1.2); yield* turn(0); say(pick(['아니\n세개나 틀려써', '우씨\n단어 하나두 기억안나']), 2.6); C.expr('half', 'frown'); Sound.snap(); S.happy = Math.max(0, S.happy - 4); hud(); setStatus('단어 틀려서 우울한 중'); yield* wait(1.4); sit('floor'); C.expr('half', 'frown', { blush: .2, browA: 1 }); sad = true; dimT = .45; $('#b-hug').classList.add('want');
    yield* wait(6, e => { C.hands(-.3, .16, .5); C.T.lean = .2; C.T.hX = .3; C.T.hZ = .06 + Math.sin(e * 1.3) * .03; C.T.sway = Math.sin(e * 1.3) * .03; }); sad = false; dimT = 0; $('#b-hug').classList.remove('want'); C.expr('open', 'flat'); C.reset(); yield* stand(); say('다시 외워야징'); yield* wait(1.6); },
  * hug(after) { // 흰 팔이 꼬옥
    yield* stand(); if (root.position.z < -.6) yield* walk(clamp(root.position.x, -1, 1), .5, 2.8); yield* turn(0, .15); arms.position.copy(root.position); arms.scale.setScalar(K); arms.visible = true; C.expr('wide', 'o', { blush: .6 }); Sound.stretch(); hugU = 0; hugS = 0; const mv = () => setArms(hugU, hugS); mv();
    yield* wait(.9, e => { hugU = 1 - (1 - Math.min(1, e / .85)) ** 2; mv(); C.hands(-.56, .3, .2); }); C.boing(5); Sound.pop(); C.expr('happy', 'smile', { blush: 1, squish: .3 }); burst('heart', 8, headTop(.4), 1.4); say(after ? pick(['재혁이가 안아주니깐\n다 풀려써', '회복해써', '히\n져도 괜찮당 이러면']) : pick(['히\n따뜻해', '너무너무 사랑해', '이러고 계속 있장', '내꺼얌', '더 꼬옥 안아줭'])); let n = 0;
    yield* wait(4.6, e => { hugS = Math.min(1, e * 3) * (.8 + Math.sin(e * 3.2) * .2); mv(); C.hands(-.5, .62, .42); C.T.elbow = .6; C.T.sway = Math.sin(e * 1.9) * .07; arms.rotation.z = Math.sin(e * 1.9) * .05; C.T.hZ = Math.sin(e * 1.9) * .1; C.T.hX = .08; C.T.hy = .56 - hugS * .02; C.face.squish = .25 + hugS * .2; if (e > n) { n += .9; fx('heart', headTop(.5).add(V(rand(-.8, .8), 0, .2)), V(rand(-.2, .2), .8, .1), 1.6, { sway: .5 }); C.sqV += 1.3; } });
    C.expr('happy', 'grin', { blush: .85 }); gain({ happy: after ? 16 : 9 }, 6); yield* wait(.6, e => { hugU = Math.max(0, 1 - e / .5); hugS = 0; mv(); }); arms.visible = false; arms.rotation.z = 0; C.reset(); yield* wait(.7); C.expr('open', 'smile', { blush: .6 }); },
  * music() {
    yield* walk(rand(-.5, .5), .75); yield* turn(0); C.headphones.visible = true; RM.deskHp.visible = false; C.expr('happy', 'smile', { blush: .45 }); say(pick(['이노래 너무조앙', '재혁이 헤드폰\n내꺼얌'])); const sc = [262, 330, 392, 440, 523, 587, 659]; let b = -1; bopping = true;
    yield* wait(rand(20, 28), e => { const w = e * 3.4 * PI / 2, s = Math.sin(w), B = Math.floor(e * 3.4); C.T.sway = s * .1; C.T.hZ = -s * .16; C.T.hy = .55 + Math.abs(s) * .05; C.hands(-.5, .4 + s * .1, .25, .5, .4 - s * .1, .25); C.T.FL.y = .08 + Math.max(0, s) * .08; C.T.FR.y = .08 + Math.max(0, -s) * .08; if (B > b) { b = B; if (B % 2 === 0 || Math.random() < .4) Sound.pluck(pick(sc)); if (B % 4 === 0) Sound.pluck(131); if (B % 5 === 0) fx('note', headTop(.3).add(V(rand(-.9, .9), 0, 0)), V(rand(-.2, .2), .6, .1), 1.8, { sway: .8 }); } }); gain({ happy: 7 }, 4); },
  * dayselfie(id) { // 심심하면 셀카 찍어서 재혁이한테
    yield* stand(); if (root.position.z < -.4 || Math.abs(root.position.x) > 1.6) yield* walk(clamp(root.position.x, -.8, .8), .6, 2.4); yield* turn(0, .2); let n = id ? 1 : pick([1, 1, 2, 3]); if (!id) say(pick(['셀카 찍어야징', '재혁이한테 보내야징', '나 지금 좀 예쁜듯', '아니 이건 찍어야대']), 2);
    while (n-- > 0) {
      const q = DAY.find(p => p.id === (id || window.__day)) || pick(DAY.filter(p => !dayUsed.includes(p.id))); dayUsed.push(q.id); if (dayUsed.length > 9) dayUsed.shift(); q.day = true; setStatus('재혁이한테 보낼 셀카 찍는 중'); phone.visible = selfieOn = true; C.handK = 16; C.expr(q.eyes || 'open', q.mouth || 'smile', { blush: .6, browA: q.browA || 0 }); (q.props || []).forEach(k => PROP[k].visible = true); if (q.glasses) C.glasses.visible = true; if (q.hp) { C.headphones.visible = true; RM.deskHp.visible = false; }
      const hold = e => { q.food ? (C.hands(-.3, .75, .7, .3, .75, .7), C.T.hX = .25) : q.do ? 0 : (armUp(e), C.T.hZ = Math.sin(e * 1.8) * .05); }; yield* wait(.9, e => { hold(e); if (q.do) q.do(0); }); yield* shoot(q, e => { hold(e); if (q.do) q.do(e); }); yield* wait(.25);
      offProps(); C.glasses.visible = S.look.glasses; C.headphones.visible = false; RM.deskHp.visible = true; C.T.hY = C.T.hX = C.T.hZ = 0; C.expr('happy', 'grin', { blush: .7 }); sendSelfie(q.text, 7); say(q.text, 2.8); burst('heart', 4, headTop(.4), 1.1); yield* wait(n > 0 ? 1.5 : 2.4, e => { C.hands(-.26, .66, .6, .26, .66 + Math.sin(e * 22) * .015, .6); C.T.hX = .12; }); C.T.hX = 0;
    } phone.visible = selfieOn = false; gain({ happy: 4 }, 4); C.reset(); yield* wait(.4); },
  * petcat() { // 고양이 쓰다듬기
    yield* stand(); Cat.held = true; Cat.mode = 'sit'; Cat.t = 99; const p = Cat.pos(), s = p.x > 0 ? -1 : 1; Cat.p.yaw = 0; say(pick(['애기야아', '우리 애기 이리왕', '아니 너무 귀여웡'])); yield* walk(clamp(p.x + s * .85, -2.3, 2.2), p.z - .12, 1.9); yield* turn(-s * .75); sit('floor'); C.expr('happy', 'grin', { blush: .75 }); Cat.pet(); let k = 0; yield* wait(5.5, e => { C.handW(s > 0 ? 'L' : 'R', V(p.x, .98 + Math.abs(Math.sin(e * 3.5)) * .07, p.z + .1 + Math.sin(e * 3.5) * .1)); C.T.lean = .18; C.T.hX = .1; if (e > 2.6 && !k) { k = 1; Cat.pet(); say(pick(['말랑말랑해', '애기 배 만져두 돼?', '재혁이보다 애기가 좋앙\n장난이얌'])); } }); gain({ happy: 6 }, 3); Cat.held = false; Cat.t = 1; C.reset(); },
  * selfie() { // 자기 전 셀카 → 메시지로 도착
    const q = SELFIES.find(p => p.id === window.__pose) || pick(SELFIES.filter(p => p.id !== lastPose)); lastPose = q.id; setStatus('재혁이한테 보낼 셀카 찍는 중'); let hold;
    yield* A.lie(); dimT = q.dark ? .9 : .4; RM.blanketH = 2.05; RM.blanketX = q.cover ? .64 : .8; phone.visible = selfieOn = true; Sound.pop(); C.expr('open', 'smile', { blush: .45 });
      hold = e => { C.hands(-.2, .7, .42, .62, 1.0 + Math.sin(e * 2) * .015, 1.0); C.T.hZ = .04 + Math.sin(e * 1.7) * .035; C.T.hY = Math.sin(e * 1.2) * .06; };
    if (q.heart) hold = e => { C.hands(-.56, 1.42, .9, .56, 1.42, .9); C.T.hZ = .04 + Math.sin(e * 2.4) * .05; };
    C.handK = 14; yield* wait(1.2, hold); C.heartHands.visible = !!q.heart; C.heartHands.position.set(0, 1.5, 1.0); C.heartHands.scale.setScalar(.9); if (q.heart) phone.visible = false; C.expr(q.eyes, q.mouth, { blush: .75, browA: q.id === 'duck' ? -1 : 0 }); yield* wait(.8, hold); yield* shoot(q, hold); C.heartHands.visible = false; phone.visible = true;
    C.expr('open', 'smile', { blush: .6 }); yield* wait(1, e => { C.hands(-.26, .62, .6, .26, .62 + Math.sin(e * 22) * .015, .6); C.T.hX = .12; }); sendSelfie(); C.expr('happy', 'smile', { blush: .8 }); C.T.hX = C.T.hY = C.T.hZ = 0; say('재혁아 잘자 사랑해❤️', 4.5); burst('heart', 6, headTop(.4), 1.2);
    yield* wait(2.4, e => { C.hands(-.2, .7, .42, .5, .95 + Math.sin(e * 8) * .06, .6); }); phone.visible = selfieOn = false; },
  * lie() { if (posture === 'bed') return; yield* walk(-2.5, .1, 1.5); yield* wait(.5, () => C.hands(-.53, .16, .1, .2, 1.05, .6)); posture = 'bed'; C.reset(); C.rate = 9; C.glasses.visible = false; C.T.rz = 1.36; C.T.hZ = .02; C.hands(-.2, .7, .42, .24, .62, .42); C.T.FL.set(-.14, .1, .05); C.T.FR.set(.14, .16, .05); yield* hop(-2.12, .98, -1.98, 0, .55, .9); },
  * bedtime() { // 잘자 하고 눈 감았다가… 스르륵 뜨고 영상 보기
    C.expr('sleep', 'smile', { blush: .7 }); C.hands(-.2, .7, .42, .24, .62, .42); dimT = 1; yield* wait(3.2, e => { C.T.lean = Math.sin(e * 1.5) * .02; C.T.hX = C.T.hY = 0; C.T.hZ = .02; });
    C.expr('half', 'smile', { blush: .5 }); yield* wait(1.3, e => { C.eyes.half.scale.y = Math.min(1, .12 + e * .8); }); C.eyes.half.scale.y = 1; C.expr('open', 'smirk'); yield* wait(.7, e => { C.T.hY = Math.sin(e * 9) * .22; }); C.T.hY = 0;
    C.expr('wink', 'tongue', { blush: .7 }); C.boing(2); say('난 아직 안졸리지롱', 2.6); Sound.wiggle(); yield* wait(2.5, e => { C.T.hZ = .02 + Math.sin(e * 9) * .06; }); C.expr('happy', 'grin'); say('유튜브봐야지~', 2.4); setStatus('몰래 유튜브 보는 중'); C.handK = 14; const hold = e => { C.hands(-.27, .98 + Math.sin(e * 1.7) * .015, .86, .27, .98 + Math.sin(e * 1.7) * .015, .86); C.T.hX = .1; };
    phone.visible = true; Sound.pop(); tubeOn = true; dimT = .85; yield* wait(2.2, hold); C.expr('open', 'smile', { blush: .5 }); let k = 0;
    const beat = [[1.5, () => { C.expr('wide', 'o', { blush: .5 }); say('헐 맛있겠당', 2.4); }], [4.5, () => { C.expr('happy', 'grin', { blush: .6 }); C.boing(1.6); say('ㅋㄱㅋㅅㅋㅅㅋㄱㅋㄱ', 2.4); }], [7.5, () => { C.expr('open', 'smile'); say('이것만 보고 자야징', 2.6); }], [10.8, () => { C.expr('half', 'flat'); }], [12.4, () => { C.expr('sleep', 'smile'); }], [13.3, () => { C.expr('half', 'flat'); }]];
    yield* wait(14.6, e => { hold(e); if (e > 10.8) C.T.hX = .1 + Math.max(0, Math.sin((e - 10.8) * 1.9)) * .22; if (beat[k] && e > beat[k][0]) beat[k++][1](); });
    C.expr('sleep', 'open', { blush: .5 }); say('아웅 이제 졸령', 2.8); yield* wait(2.4, e => { hold(e); C.T.hX = -.1; }); C.expr('half', 'smile'); say('잘랭', 2); yield* wait(1.4, hold); tubeOn = false; phone.visible = false; Sound.pop(); C.T.hX = 0; C.expr('sleep', 'smile', { blush: .6 }); C.hands(-.2, .7, .42, .24, .62, .42); yield* wait(1.6); },
  * sleep(night) {
    chatQ = []; const shot = (act && act.byUser) || (night && Date.now() - lastSelfie > 18e5); if (shot) { lastSelfie = Date.now(); yield* A.selfie(); }
    if (posture !== 'bed') { C.expr('sleep', 'o'); if (!shot) say(night ? '잘자~\n재혁아' : '나 조금만 잘겡'); yield* A.lie(); } C.rate = 9; C.T.hX = C.T.hY = 0; C.T.hZ = .02; C.hands(-.2, .7, .42, .24, .62, .42);
    RM.blanketH = 2.05; RM.blanketX = .8; if (shot) yield* A.bedtime(); dimT = night || hourNow() >= 19 || hourNow() < 6 ? 1 : .35; C.expr('sleep', 'sleep', { blush: .5 }); setStatus(night ? '코 골면서 자는 중' : '코 골면서 낮잠 자는 중'); let nx = 1, sn = 1.2, tk = 5, ft = rand(11, 15), fp = -9, fn = 0, i = 0, s0 = -9; const talk = [...SLEEP_TALK].sort(() => Math.random() - .5);
    const dur = night ? 1e9 : rand(45, 60); let el = 0; yield* wait(dur, (e, dt) => { el += dt; S.energy = Math.min(100, S.energy + dt * .9);
      const u = e - s0, inn = u < 1.15; // 들이쉴 때 드르렁, 내쉴 때 푸우
      if (e > sn) { s0 = e; sn = e + 3.7; Sound.snore(); C.expr('sleep', 'open', { blush: .55 }); if (bubT <= 0 && e < tk - 1.5) say('드르렁…', 1.3, 'quiet'); }
      if (inn) { C.T.hX = -.12 * Math.sin(u / 1.15 * PI / 2) + Math.sin(e * 62) * .018; C.T.lean = .03; RM.blanketH = 2.05 + u * .26; } else { if (u < 2.7 && C.face.mouth !== 'octo') C.expr('sleep', 'octo', { blush: .55, puff: .5 }); if (u >= 2.7 && C.face.mouth !== 'sleep') C.expr('sleep', 'sleep', { blush: .5 }); C.T.hX = 0; C.T.lean = -.02; RM.blanketH = 2.05; }
      if (e > ft) { ft = e + rand(15, 24); fp = e; fn = 0; tk = Math.max(tk, e + 3.4); sn = Math.max(sn, e + 2.6); Sound.fart(); if (Cat.onBed) Cat.startle(); say(pick(['뿡', '뿡, 푸붑, 뿡', '뽀옹..', '뿌우웅']), 2.2); C.expr('sleep', 'smile', { blush: .85 }); } // 자면서 방구
      if (e - fp < 1.5) { RM.blanketH = 2.05 + Math.max(0, Math.sin((e - fp) * 15)) * .7; if (fn < 3 && e - fp > [0, .42, 1][fn]) { fn++; fx('puff', V(-2.05 + rand(-.15, .15), 1.45, -1.1), V(rand(.1, .5), .5, .35), 1.5, { s: 1.5, sway: .3 }); } }
      if (e > nx) { nx = e + 1.2; fx('z', headTop(.55).add(V(.3, .35, .3)), V(.25, .45, 0), 2, { s: rand(.8, 1.7), sway: .3 }); }
      if (e > tk) { tk = e + rand(5.5, 8.5); say(talk[i++ % talk.length], 3.4); C.boing(.8); }
      if (night && hourNow() >= 8 && hourNow() < 21 && e > 30) nightOver = true; if (nightOver) throwDone(); });
    nightOver = false; yield* wake(); gain({ happy: 4 }, 8); },
  * toilet(rubbed) {
    yield* stand(); yield* turn(0); C.expr('wide', 'wave', { blush: .5, brow: 1 }); say('야우야아아아아앙\n나 화장실'); Sound.grumble(); C.boing(3); C.rate = 20;
    const hold = () => C.hands(-.17, .26, .44, .17, .2, .46); yield* wait(1.3, e => { hold(); C.T.hx = Math.sin(e * 26) * .035; C.T.lean = .16; C.T.knee = -.35; C.T.hy = .52; }); C.expr('squeeze', 'wave', { blush: .6 });
    const dx = ROOM.DOOR; yield* trot(dx, -2.15, hold); RM.doorT = 1; Sound.door(); yield* wait(.3); yield* trot(dx + .1, -5.1, hold, 3.4); yield* turn(0, .15); locked = true; hurry = false; RM.doorT = 0; Sound.door(); yield* wait(.45); RM.setSign(true); C.reset();
    say(pick(['끄응', '휴 살았당', '잠시마안']), 1.8); yield* waitH(1.7); Sound.plop(); yield* waitH(.9); if (!hurry) Sound.plop(); yield* waitH(.8); Sound.flush(); say('쏴아아아—', 2.2); yield* wait(hurry ? 1.2 : 2.5); RM.setSign(false); RM.doorT = 1; Sound.door(); C.expr('happy', 'grin', { blush: .5 }); yield* wait(.35); yield* trot(dx, -1.9, null, 2.4); RM.doorT = 0; locked = false; S.needToilet = false;
    if (pending) { gain({ happy: 5 }, 4); return; }
    yield* walk(0, .75, 2.2); yield* turn(0); C.expr('happy', 'grin', { blush: .55 }); Sound.tada(); say(pick(['다행이당', '회복해써 (당당)'])); burst('star', 8, headTop(.2), 1.8); gain({ happy: 5, hunger: rubbed ? -4 : 0 }, 5); C.T.lean = -.12; C.T.hX = -.1; yield* wait(2.6, e => { C.hands(-.44, .12, .16); C.T.elbow = 1.2; C.T.hy = .58 + Math.abs(Math.sin(e * 5)) * .05; C.T.hZ = Math.sin(e * 5) * .07; }); C.reset(); },
  * hello(i) { const [t, eye, mouth, k] = HELLO[i]; yield* stand(); yield* turn(0, .15); C.expr(eye, mouth, { blush: .7 }); C.boing(3); say(t, 4.5); Sound.love(); if (k === 'heart') burst('heart', 8, headTop(.3), 1.6); if (k === 'star') burst('star', 10, headTop(.3), 2);
    yield* wait(3.6, e => { if (k === 'poop') { C.hands(-.5, .22, .18); C.T.elbow = 1.2; C.T.hZ = .16 + Math.sin(e * 4) * .03; C.T.lean = .12; } else { const h = k === 'star' ? Math.abs(Math.sin(e * 7)) * Math.max(0, 1 - e / 2.6) : 0; root.position.y = h * .32; k === 'star' ? C.hands(-.66, 1.2, .15) : C.hands(-.53, .16, .1, .74, 1.02 + Math.sin(e * 12) * .1, .25); C.T.hZ = Math.sin(e * 6) * .08; } }); root.position.y = 0; C.reset(); yield* wait(.3); },
* mutter() { const o = pick(OFTEN.filter(x => x !== A.lastM)); A.lastM = o; yield* act1(o); },
  * tease() { const o = pick(TEASE.filter(x => x !== A.lastT)); A.lastT = o; yield* act1(o, { tease: true }); },
  * reply([text, k, tz, total]) { yield* act1([text, k], { tease: tz, quiet: true, dur: 3 }); yield* wait(Math.max(0, total - 4.5), e => { C.hands(-.56, .62 + Math.sin(e * 8) * .1, .5, .56, .62 - Math.sin(e * 8) * .1, .5); C.T.hZ = Math.sin(e * 4) * .09; C.T.lean = .1; if (e % 3 < .05) C.expr(pick(['open', 'happy', 'wide']), 'smile', { blush: .6 }); }); },
  // ── 만졌을 때 ──
  * pat() { yield* stand(); yield* turn(0, .15); C.expr('happy', 'grin', { blush: .7 }); C.face.mess = 1; C.hands(-.36, .5, .42); gain({ happy: 4 }, 2); say(pick(['히', '더 해줭', '아니\n앞머리는 안대', '너 반응해주면 나 신나버려'])); patT = 1.8; yield* wait(9, (e, dt) => { patT -= dt; const w = Math.sin(e * 13); C.T.hZ = Math.sin(e * 5) * .12; C.T.hX = .1; C.T.twist = w * .06; C.T.hx = w * .03; if (patT <= 0) throwDone(); }); C.expr('open', 'smile', { blush: .5 }); C.reset(); yield* wait(.7, () => { C.face.mess = .6; }); },
  * squish() { yield* stand(); yield* turn(0, .15); Sound.boing(); C.expr('open', 'octo', { squish: 1.05, blush: .75, brow: 1 }); C.hands(-.42, .2, .3); say(pick(['우웁 므아야', '볼 눌려써', '내가 만두냐뇨'])); gain({ happy: 3 }, 2); yield* wait(1.9, e => { C.face.squish = 1.05 + Math.sin(e * 9) * .07; C.T.hZ = Math.sin(e * 7) * .05; }); C.expr('open', 'smile', { blush: .65 }); yield* wait(.8); C.reset(); },
  * pull() { yield* stand(); root.rotation.y = 0; C.expr('squeeze', 'wave', { blush: .95 }); Sound.stretch(); say('아야야 볼 늘어나', 2); while (touch && touch.pull) { yield; if (!touch) break; const s = clamp(touch.amt, .15, 1.25); C.face.stL = C.face.stR = s; C.face.blush = .7 + s * .25; C.T.hZ = Math.sin(C.time * 18) * .02; } Sound.snap(); C.expr('wide', 'o', { blush: .95 }); C.boing(2.5); yield* wait(.5); C.expr('open', 'pout', { blush: .95 }); C.hands(-.42, .98, .52); say(pick(['우씨\n볼 빨개져써', '악랄하네'])); gain({ happy: 3 }, 2); yield* wait(1.7, () => { C.T.hZ = .08; }); C.reset(); C.expr('open', 'smile', { blush: .7 }); yield* wait(.4); },
  * kiss() { yield* stand(); yield* turn(0, .12); C.expr('happy', 'pout', { blush: .85 }); C.T.lean = .3; C.T.hX = -.22; C.hands(-.42, .25, -.25); yield* wait(.42); Sound.kiss(); const m = V(0, -.27, 1); C.skull.localToWorld(m); burst('heart', 14, m, 2.1); C.boing(3); say('쪽!', 1.1); yield* wait(.55); C.expr('heart', 'grin', { blush: .95 }); Sound.love(); say(pick(['히', '한번더!!', '나 신나버려'])); gain({ happy: 10 }, 5); C.reset(); C.rate = 18; let n = 0; yield* wait(2.6, e => { const w = e * 8, h = Math.abs(Math.sin(w)); root.position.y = h * .38; C.T.FL.y = .08; C.hands(-.62, 1.15 + h * .2, .15); C.T.hZ = Math.sin(w) * .12; if (w / PI > n) { n++; C.sqV += 1.6; if (n % 2) fx('heart', headTop(.2).add(V(rand(-.9, .9), 0, .2)), V(rand(-.3, .3), 1, .2), 1.4, { sway: .5 }); } }); root.position.y = 0; const y0 = root.rotation.y; yield* wait(.5, e => { root.rotation.y = y0 + e / .5 * TAU; }); root.rotation.y = 0; C.reset(); C.expr('happy', 'smile', { blush: .8 }); yield* wait(.8); },
  * chest() { yield* stand(); yield* turn(0, .12); C.expr('happy', 'smile', { blush: .9 }); C.boing(2); Sound.love(); C.hands(-.08, .66, .5, .1, .62, .52); say(pick(['두근두근 들령?', '재혁이만 보면 이랭', '여기 재혁이 있당'])); gain({ happy: 3 }, 2); let n = 0; yield* wait(2.8, e => { C.hands(-.08, .66, .5, .1, .62, .52); C.T.hZ = Math.sin(e * 3) * .1; C.T.hX = .06; if (e > n * .55) { n++; C.sqV += 1.3; fx('heart', headTop(-.2).add(V(rand(-.4, .4), 0, .6)), V(rand(-.4, .4), .9, .2), 1.3, { sway: .5 }); } }); C.reset(); C.expr('open', 'smile', { blush: .7 }); yield* wait(.5); },
  * butt() { yield* stand(); yield* turn(0, .15); C.expr('happy', 'grin', { blush: .7 }); C.rate = 24; say(pick(['나 신나버려', '야우야아아아아앙', '이거 내춤이얌 (당당)'])); buttT = 2.2; let n = 0; yield* wait(9, (e, dt) => { buttT -= dt; const w = e * 11, s = Math.sin(w); C.T.hx = s * .12; C.T.sway = -s * .13; C.T.hZ = s * .1; C.T.hy = .54 + Math.abs(Math.cos(w)) * .05; C.hands(-.55, .75 + s * .3, .3, .55, .75 - s * .3, .3); if (w / PI > n) { n++; if (n % 2) Sound.wiggle(); if (n % 5 === 0) fx('note', headTop(.4).add(V(rand(-.8, .8), 0, 0)), V(rand(-.2, .2), .7, .1), 1.4, { sway: .6 }); } if (buttT <= 0) throwDone(); }); gain({ happy: 4 }, 2); C.reset(); },
  * tickle() { yield* stand(); yield* turn(0, .12); C.boing(2.6); Sound.pop(); C.expr('squeeze', 'grin', { blush: .6 }); say(pick(['아니 간지러웡\nㅋㄱㅋㅅㅋㅅㅋㄱ', '우씨 하지마아'])); yield* wait(1.4, e => { C.hands(-.22, .34, .45, .22, .3, .45); C.T.lean = .12; C.T.hx = Math.sin(e * 22) * .02; }); gain({ happy: 2 }, 1); C.reset(); },
};

function* waitH(t) { let e = 0; while (e < t && !hurry) e += yield; }
function* wake() { C.expr('half', 'o'); RM.blanketH = .45; dimT = 0; yield* stand(); C.expr('happy', 'o'); say(pick(['잘잤당', '눈떴는데\n재혁이당'])); yield* wait(1.6, e => { C.hands(-.55, 1.45, -.1); C.T.sway = Math.sin(e * 3) * .15; }); C.reset(); }
function* trot(x, z, hold, sp = 3) { const p = root.position, dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz), sx = p.x, sz = p.z; yield* turn(Math.atan2(dx, dz), .12); let n = 0; C.handK = 22; yield* wait(d / sp, e => { const q = Math.min(1, e * sp / d); p.x = sx + dx * q; p.z = sz + dz * q; const w = e * 19, s = Math.sin(w), c = Math.cos(w); C.T.FL.set(-.13, .08 + Math.max(0, c) * .13, s * .15); C.T.FR.set(.13, .08 + Math.max(0, -c) * .13, -s * .15); C.T.sway = s * .07; hold ? hold() : C.hands(-.5, .25, -s * .2, .5, .25, s * .2); if (w / PI > n) { n++; Sound.step(); } }); C.reset(); }
function* toChair() { yield* walk(1.2, -.35); posture = 'chair'; C.reset(); sit('chair'); yield* hop(1.72, 0, -1.17, 1.02, .45, .5); C.handK = 18; }
function* workoutEnd() { camOff = 0; yield* stand(); yield* turn(0); C.expr('happy', 'grin', { blush: .7 }); Sound.tada(); S.train++;  say(pick(['운동 끝났당!!', '나 진짜 대단해 (당당)', '엽떡 먹어도 되겠넹', '재혁아 봐써?!'])); burst('star', 6, headTop(.2), 1.6); gain({ energy: -12, hunger: -8, happy: 5 }, 10); C.hands(-.72, .95, .12, .72, .95, .12); C.T.elbow = 1.5; yield* wait(1.9, e => { const p = Math.sin(e * 7) * .06; C.hands(-.72 + p, .98, .12, .72 - p, .98, .12); C.T.hy = .57 + Math.abs(p) * .4; }); C.reset(); }

// 답변 문장 → 몸짓
const MOODS = [[/ㅠㅠ|미안/, 'sorry'], [/사랑|나두~|내꺼|보고\s?싶|비타민|안아|예쁘|예뻐|재혁이|쪽/, 'love'], [/추워|춥|따뜻하게/, 'cold'], [/잘자|자자|어서\s?자|졸려|잠|피곤/, 'yawn'], [/화장실|똥|배\s?아/, 'belly'], [/이겼|좋다|가자|콜|최고/, 'cheer'], [/운동|푸쉬|푸시|철봉|근육|오운완/, 'flex'], [/배고|치킨|피자|떡볶|초밥|냉면|먹|맛있|청년다방/, 'yum'], [/공부|수학|미적분|적분|어려|모르|음|글쎄|\?/, 'think'], [/ㅋㅋ|ㅋㄱ|헤헤|히히|ㅎㅎ|^히$/, 'giggle'], [/당당|내가\s?짱|잘했|잘하/, 'proud'], [/./, 'nod']];
function moodOf(text, heavy) { const full = text, flat = t => t.replace(/[\s.!~\[\]]/g, ''); const tz = TEASE.find(o => flat(full).includes(flat(o[0]))); if (heavy) return ['care', false]; if (tz) return [tz[1], true]; const of = OFTEN.find(o => flat(full).includes(flat(o[0]))); return [of ? of[1] : MOODS.find(m => m[0].test(full))[1], false]; }
const FACE = { zit: ['half', 'frown'], proud: ['happy', 'grin'], serious: ['half', 'flat', { browA: -1 }], cheer: ['happy', 'open'], belly: ['half', 'wave'], yawn: ['sleep', 'open'], love: ['happy', 'grin', { blush: .85 }], giggle: ['happy', 'grin', { blush: .7 }], explain: ['open', 'open'], fart: ['happy', 'octo', { blush: .7 }], ball: ['happy', 'grin'], smell: ['happy', 'smile', { blush: .7 }], mana: ['half', 'wave'], spin: ['happy', 'grin'],
  kitkat: ['happy', 'grin', { blush: .6 }], nod: ['open', 'smile'], think: ['half', 'flat'], yum: ['happy', 'chew', { blush: .55 }], flex: ['happy', 'smirk'], cold: ['squeeze', 'wave', { blush: .75 }], sorry: ['half', 'frown', { browA: 1 }], care: ['open', 'frown', { browA: 1, blush: .4 }] };
const SLY = { proud: ['wink', 'smirk'], serious: ['half', 'smirk'], cheer: ['wink', 'grin'], explain: ['half', 'smirk'], fart: ['happy', 'octo'], ball: ['wink', 'grin'], smell: ['half', 'smirk'], mana: ['half', 'smirk'], spin: ['wink', 'grin'], love: ['wink', 'smirk'], giggle: ['half', 'smirk'] }; // 놀리는 표정
function* act1([text, k], { tease = false, quiet = false, dur = 3.2 } = {}) { // 대사에 맞는 표정과 몸짓
  yield* stand(); if (root.position.z < -.4) yield* walk(clamp(root.position.x, -1, 1), .6); yield* turn(0, .2); const T = C.T, S1 = (e, w) => Math.sin(e * w), E = (tease && SLY[k]) || FACE[k]; let n = 0;
  C.expr(E[0], E[1], tease ? { blush: .6 } : E[2]); C.zit.visible = k === 'zit' && !tease; PROP.car.visible = k === 'kitkat'; const tell = () => { if (!quiet) say(text, dur + (tease ? 1.5 : .5)); }; if (k !== 'fart') { tell(); C.boing(1.6); } if (!quiet && (k === 'proud' || k === 'spin')) Sound.tada(); if (!quiet && k === 'cheer') Sound.love();
  if (k === 'fart') { yield* turn(PI - .5, .25); T.hY = -1.2; T.lean = .4; tell(); Sound.fart(); }
  if (k === 'spin') { const y = root.rotation.y; yield* wait(.9, e => { root.rotation.y = y + Math.min(1, e / .85) * TAU; C.hands(-.72, .95, .1); }); root.rotation.y = 0; burst('star', 9, headTop(.3), 2); }
  if (k === 'love') burst('heart', 7, headTop(.4), 1.5);
  yield* wait(dur, e => {
    if (k === 'zit') { C.hands(-.3, .5, .45, .45, .98, .62); T.hZ = -.1 + S1(e, 3) * .03; T.hX = .06; }
    else if (k === 'proud') { C.hands(-.44, .14, .16); T.elbow = 1.2; T.lean = -.14; T.hX = -.14; T.hZ = S1(e, 4) * .05; }
    else if (k === 'serious') { C.hands(.2, .46, .46, -.2, .4, .5); T.elbow = .6; T.hX = .1 + Math.max(0, S1(e, 4)) * .1; T.lean = .08; }
    else if (k === 'cheer') { const h = Math.abs(S1(e, 7)); root.position.y = h * .18; C.hands(-.5, .2, .15, .68, 1.2 + h * .12, .15); T.hZ = S1(e, 7) * .08; }
    else if (k === 'kitkat') { const u = Math.min(1, e * 2.2); C.hands(-.2, .66, .55 + u * .3, .2, .66, .55 + u * .3); PROP.car.position.set(0, .78 + Math.abs(S1(e, 5)) * .04, .62 + u * .34); PROP.car.rotation.y = .75 + S1(e, 2.2) * .5; T.lean = .12; T.hZ = S1(e, 4) * .1; }
    else if (k === 'belly') { C.hands(-.17, .27, .46, .17, .22, .47); T.lean = .14; T.hx = S1(e, 5) * .03; }
    else if (k === 'yawn') { C.hands(-.55, .2, .1, .2, 1.03, .66); T.hX = -.14; T.sway = S1(e, 2) * .06; if (e > 1.6 && !n) { n = 1; C.expr('half', 'smile'); } }
    else if (k === 'love') { C.hands(-.62, .9 + S1(e, 9) * .08, .42, .62, .9 - S1(e, 9) * .08, .42); T.hZ = S1(e, 5) * .12; T.lean = .1; }
    else if (k === 'giggle') { C.hands(-.2, .92, .6, .2, .92, .6); T.hy = .56 + Math.abs(S1(e, 13)) * .025; T.hZ = S1(e, 5) * .1; }
    else if (k === 'explain') { C.hands(-.56, .62 + S1(e, 8) * .08, .5, .56, .62 - S1(e, 8) * .08, .5); T.hZ = S1(e, 4) * .08; T.lean = .1; if (e > 1.7 && !n) { n = 1; C.expr(tease ? 'wink' : 'happy', 'grin'); C.boing(3); } }
    else if (k === 'fart') { const w = S1(e, 15); T.hx = w * .09; C.buttW = e * 15; C.hips.rotation.z = w * .16; C.hands(-.42, .5, .3); const b = [0, .42, 1][n]; if (b !== undefined && e > b) { n++; C.boing(2); const p = V(0, .55, -.6); root.localToWorld(p); fx('puff', p, V(rand(-.5, .5), .35, .5), 1.1, { s: 1.3 }); } }
    else if (k === 'ball') { const h = Math.abs(S1(e, 6.5)); root.position.y = h * .62; C.hands(-.42, .3, .32); if (e * 6.5 / PI > n + 1) { n++; C.sqV = -3.4; Sound.boing(); } }
    else if (k === 'smell') { C.hands(-.5, .2, .1, .16 + S1(e, 11) * .1, .84, .62); T.hX = -.1; T.lean = .08; T.sway = S1(e, 2) * .05; }
    else if (k === 'mana') { C.hands(-.34 + S1(e, 10) * .03, .72, .86, .34 + S1(e, 9) * .03, .72, .86); T.lean = .24; T.hX = -.1; T.hZ = S1(e, 2.4) * .08; if (e > n * .55) { n++; fx('drop', headTop(.4).add(V(rand(-.7, .7), 0, .2)), V(0, .7, 0), 1, { s: 1.1 }); } }
    else if (k === 'spin') { C.hands(-.7, 1.05, .12); T.hZ = S1(e, 6) * .1; }
    else if (k === 'nod') { T.hX = Math.max(0, S1(Math.min(e, 1.4), 9)) * .2; T.hZ = .05; }
    else if (k === 'think') { C.hands(-.2, .46, .48, .16, .84, .64); T.hZ = .14 + S1(e, 1.6) * .03; T.hY = -.12; }
    else if (k === 'yum') { C.hands(-.2, .3, .46, .2 + S1(e, 8) * .07, .3 + Math.cos(e * 8) * .06, .47); T.hZ = S1(e, 4) * .06; }
    else if (k === 'flex') { const p = S1(e, 7) * .05; C.hands(-.72 + p, .98, .12, .72 - p, .98, .12); T.elbow = 1.5; T.hX = -.06; }
    else if (k === 'cold') { C.hands(.22, .56, .46, -.22, .48, .5); T.elbow = .5; T.hx = S1(e, 34) * .015; T.lean = .1; T.hX = .08; }
    else if (k === 'sorry') { C.hands(-.07, .7, .56, .07, .7, .56); T.lean = .2; T.hX = .16; }
    else if (k === 'care') { C.hands(-.4, .6, .62, .4, .6, .62); T.lean = .16; T.hZ = .1 + S1(e, 1.4) * .03; } });
  root.position.y = 0; C.hips.rotation.z = 0; C.zit.visible = PROP.car.visible = false; C.buttT = 0; if (k === 'fart') yield* turn(0, .25);
  if (tease) { C.reset(); C.expr('wink', 'tongue', { blush: .75 }); C.boing(2.6); Sound.wiggle(); yield* wait(1.5, e => { T.lean = .2; T.hX = -.12; T.hZ = .16 + S1(e, 10) * .06; C.hands(-.42, .16, .16, .5, .98, .5); T.elbow = .8; }); } // 메롱
  C.reset(); C.expr('open', 'smile'); yield* wait(.4);
}
const HELLO = [['재혁이당!!', 'happy', 'grin', 'star'], ['재혁아 보고싶었어', 'happy', 'smile', 'heart'], ['재혁이 왔당\n나 할말 진짜 많앙', 'happy', 'grin', 'poop']]; // 들어올 때 인사
function greet() { let last = -1; try { last = +(localStorage.getItem(LSK + '-hi') ?? -1); } catch (e) { } const i = pick([0, 1, 2].filter(x => x !== last)); try { localStorage.setItem(LSK + '-hi', i); } catch (e) { } go('hello', i, false); }
const NAMES = { hug: 'react', hello: 'react', pat: 'react', squish: 'react', pull: 'react', kiss: 'react', chest: 'react', butt: 'react', tickle: 'react' };
const go = (k, arg, user = true) => { run(NAMES[k] || (k === 'sleep' ? (arg ? 'night' : 'nap') : k), A[k](arg), user, k); };
function auto() { // 스스로 하는 일 고르기
  if (S.needToilet && lastAuto !== 'toilet') { lastAuto = 'toilet'; return go('toilet', false, false); }
  if (isNight() && userT > 90) { lastAuto = 'sleep'; return go('sleep', true, false); }
  if (S.hunger < 35) { lastAuto = 'eat'; return go('eat', pick(Object.keys(FOODS)), false); } if (S.energy < 22) { lastAuto = 'sleep'; return go('sleep', false, false); }
  const w = { study: 3, phone: 3.2, music: 2, hoop: 1.2, bounce: 1.2, idle: 1.2, mutter: 4, tease: 2.4, dayselfie: 8, petcat: 2.5, sleep: .6, eat: S.hunger < 72 ? 1.2 : 0 }; delete w[lastAuto]; let r = Math.random() * Object.values(w).reduce((a, b) => a + b); let k; for (k in w) if ((r -= w[k]) < 0) break; lastAuto = k; go(k, k === 'eat' ? pick(Object.keys(FOODS)) : false, false);
}
function stepAct(dt) {
  if (act) { const cur = act, r = cur.gen.next(dt); if (r.done && act === cur) { act = null; resetProps(); setStatus('idle'); idleT = cur.byUser ? 3 : 1.6; C.expr('open', 'smile'); C.reset(); doneFlag = false; syncBtns(); if (pending) { const p = pending; pending = null; hurry = false; run(...p); } } }
  else if ((idleT -= dt) < 0 && !touch) auto();
}

// ── 터치 ──
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let touch = null, panX = 0, panT = 0, focus = 0;
function hitAt(e) {
  const r = stage.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam);
  { const h = ray.intersectObject(Cat.hit, false)[0], b = !locked && ray.intersectObject(C.hitHead, false)[0]; if (h && !(b && b.distance < h.distance)) return { z: 'cat' }; } if (!locked && root.position.z > -2.7) { const h = ray.intersectObjects([C.hitHead, C.hitBody], false)[0]; if (h) { const inHead = h.object === C.hitHead, p = (inHead ? C.skull : C.torso).worldToLocal(h.point.clone());
    if (inHead) { if (Math.abs(p.x) < .19 && p.y < -.13 && p.y > -.55 && p.z > 0) return { z: 'mouth' }; if (p.y < .1 && p.y > -.62) return { z: 'cheek', s: p.x < 0 ? -1 : 1 }; if (p.y >= .1) return { z: 'head' }; return { z: 'chest' }; }
    if (p.y < -.06 || (Math.abs(root.rotation.y) > 1.8 && p.y < .2)) return { z: 'knee' }; if (Math.abs(p.x) > .25 && p.y < .62) return { z: 'side' }; return { z: p.y > .5 ? 'chest' : 'belly' }; } }
  const o = ray.intersectObjects([...RM.photos.map(p => p.hit), RM.wardrobe], true)[0]; if (o) { if (o.object.userData.photo !== undefined) return { z: 'photo', i: o.object.userData.photo }; return { z: 'wardrobe' }; } return { z: 'room' };
}
const gl = $('#gl');
addEventListener('pointerup', () => { Voice.touch(); userT = 0; }, true); // 재혁이가 놀고 있으면 밤에도 안 자요
gl.addEventListener('pointerdown', e => { if (touch) return; Sound.init(); document.activeElement && document.activeElement.blur(); closePops(); if (!$('#msg').value) $('#dock').classList.remove('chatting'); const h = hitAt(e); touch = { ...h, id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, len: 0, amt: 0, px: panX }; try { gl.setPointerCapture(e.pointerId); } catch (x) { } if (!['room', 'photo', 'wardrobe', 'cat'].includes(h.z)) { C.boing(.9); focus = 4; $('#hint').classList.add('gone'); } });
gl.addEventListener('pointermove', e => {
  const t = touch; if (!t || e.pointerId !== t.id) return; const dx = e.clientX - t.lx, dy = e.clientY - t.ly; t.lx = e.clientX; t.ly = e.clientY; t.len += Math.hypot(dx, dy); const W = stage.clientWidth;
  if (t.z === 'head' && t.len > 14) { if (act && act.key === 'pat') { patT = 1.4; if (Math.random() < .2) Sound.rub(); } else if (!t.did || !act) { t.did = 1; go('pat'); } }
  if (t.z === 'cheek') { const out = (e.clientX - t.x) * t.s; if (!t.pull && out > 10) { t.pull = true; t.amt = .2; go('pull'); } if (t.pull) t.amt = out / (W * .16); }
  if ((t.z === 'belly' || t.z === 'side') && !t.did && t.len > 70) { t.did = 1; go('toilet', true); }
  if (['room', 'photo', 'wardrobe'].includes(t.z) && t.len > 8) { t.did = 1; panX = clamp(t.px - (e.clientX - t.x) / W * 5, -7, 7); panT = 4; }
});
const up = e => { const t = touch; if (!t || e.pointerId !== t.id) return; touch = null; if (e.type === 'pointercancel' || t.did || t.pull) return;
  if (t.z === 'cat') return Cat.pet(); if (t.z === 'photo') return openPhoto(t.i); if (t.z === 'wardrobe') return openCloset();
  const k = { head: 'pat', cheek: 'squish', mouth: 'kiss', chest: 'chest', knee: 'butt', side: 'toilet', belly: 'tickle' }[t.z]; if (!k) return; if (act && act.key === k && k === 'butt') { buttT = 2.2; return; } if (act && act.key === k && k === 'pat') { patT = 1.6; return; } if (act && act.key === k && k === 'toilet') return; go(k, k === 'toilet'); };
gl.addEventListener('pointerup', up); gl.addEventListener('pointercancel', up);

// ── 화면 UI ──
function hud() { $('#dd').textContent = US.days() + '일째'; $('#nm').textContent = S.name; $('#lv').textContent = 'Lv.' + level(); const l = level(), a = 12 * (l - 1) ** 2, b = 12 * l ** 2; $('#xp').style.width = clamp((S.exp - a) / (b - a) * 100, 4, 100) + '%'; for (const k of ['hunger', 'energy', 'happy']) { const el = $('#g-' + k); el.style.width = S[k] + '%'; el.parentNode.classList.toggle('low', S[k] < 30); } }
function closePops() { document.querySelectorAll('.tray').forEach(t => t.classList.remove('on')); document.querySelectorAll('#bar button').forEach(b => b.setAttribute('aria-expanded', 'false')); }
function syncBtns() { $('#b-sleep span').textContent = act && act.key === 'sleep' ? '깨우기' : '재우기'; }
const tray = id => { const on = $(id).classList.contains('on'); closePops(); if (!on) $(id).classList.add('on'); return !on; };
$('#b-food').onclick = e => { Sound.init(); Sound.pop(); e.currentTarget.setAttribute('aria-expanded', tray('#t-food')); };
$('#b-gym').onclick = e => { Sound.init(); Sound.pop(); e.currentTarget.setAttribute('aria-expanded', tray('#t-gym')); };
$('#b-sleep').onclick = () => { Sound.init(); closePops(); if (act && act.key === 'sleep') { run('idle', (function* () { yield* wake(); })(), true); } else { const h = hourNow(); go('sleep', h >= 21 || h < 8); yes(); } };
function yes() { if (!locked) say(pick(YES), 1.6); }
let lastVoice = 'rounded'; function syncVoice() { const b = $('#b-voice'), on = !!S.voice && Sound.on; if (S.voice) lastVoice = S.voice; b.hidden = !Voice.t; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? '목소리 켜짐' : '목소리 듣기'; }
$('#b-voice').onclick = () => { Sound.init(); if (S.voice && Sound.on && performance.now() - Voice.firstAt < 700) { if (!Voice.busy) Voice.say(lastSaid || '재혁아 보고싶었어'); return; } // 들어와서 처음 누른 거면 끄지 않고 바로 말해요
  const on = !!S.voice && Sound.on; if (on) { Voice.stop(); S.voice = Voice.name = ''; } else { if (!Sound.on) $('#b-snd').click(); S.voice = Voice.name = S.voice || lastVoice; Voice.say(lastSaid || '재혁아 보고싶었어'); } syncVoice(); save(true); };
$('#b-hug').onclick = () => { Sound.init(); closePops(); if (act && act.key === 'hug') return; const s = sad; focus = 7; go('hug', s); };
$('#dm').onclick = () => openGal(0); $('#b-gal').onclick = () => { Sound.init(); Sound.pop(); openGal(0); };
const chatOpen = on => { closePops(); $('#dock').classList.toggle('chatting', on); if (on) $('#msg').focus(); };
$('#b-chat').onclick = () => { Sound.init(); chatOpen(true); }; $('#cx').onclick = () => { $('#msg').blur(); chatOpen(false); };
$('#b-closet').onclick = () => { Sound.init(); Sound.pop(); closePops(); openCloset(); };
$('#b-snd').onclick = e => { Sound.init(); const on = Sound.toggle(); if (!on) Voice.stop(); syncVoice(); e.currentTarget.classList.toggle('off', !on); e.currentTarget.setAttribute('aria-label', on ? '소리 끄기' : '소리 켜기'); };
const foods = $('#t-food'), snacks = $('#t-snack'); $('#b-snack').onclick = e => { Sound.init(); Sound.pop(); e.currentTarget.setAttribute('aria-expanded', tray('#t-snack')); }; for (const k in FOODS) { const b = document.createElement('button'); b.innerHTML = `<img alt=""><b>${FOODS[k].name}</b>` + (FOODS[k].tag ? `<small>${FOODS[k].tag}</small>` : ''); b.dataset.k = k; b.onclick = () => { closePops(); go('eat', k); yes(); }; (FOODS[k].snack ? snacks : foods).append(b); }
document.querySelectorAll('#t-gym button').forEach(b => b.onclick = () => { closePops(); go(b.dataset.k); yes(); });
// 버튼 그림은 게임 속 모델을 그대로 찍어서 써요
function thumbs() {
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(28, 1, .1, 20), n = 160, h = new THREE.HemisphereLight('#fff', '#E8C0A0', .85), d = new THREE.DirectionalLight('#FFF1DC', 1.1); d.position.set(2, 5, 4); s.add(h, d);
  const cv = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(n, n, false); r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping;
  const shot = (g, sel, up = 1) => { const b = new THREE.Box3().setFromObject(g), q = b.getSize(V()), m = b.getCenter(V()); s.add(g); const D = Math.max(q.x, q.y, q.z) * 2.35; c.position.set(m.x, m.y + D * .55 * up, m.z + D * .85); c.lookAt(m); r.render(s, c); $(sel).src = cv.toDataURL(); s.remove(g); };
  for (const k in FOODS) shot(FOODS[k].make().g, `.tray [data-k=${k}] img`); { const g = grp(); g.add(bag()); shot(g, '#b-snack img', .15); } { const g = grp(), d = ppu(); d.scale.setScalar(2); d.rotation.z = .6; g.add(d); shot(g, '#b-food img', .3); }
  { const g = grp(); ell(g, M('#FFFFFF'), .5, .2, .34, 0, 0, 0); const q = fxGeo.z(); q.scale.setScalar(1.5); q.position.set(.12, .38, 0); g.add(q); const q2 = fxGeo.z(); q2.position.set(.42, .6, 0); g.add(q2); shot(g, '#b-sleep img', .3); }
  { const g = grp(), q = grp(g); q.rotation.set(0, .3, .5); dumb(q, 1.6); shot(g, '#b-gym img', .4); } { const g = grp(); ell(g, M('#4A4753'), .3, .34, .2); for (const s of [-1, 1]) { const a = ell(g, M('#4A4753'), .13, .2, .13, s * .33, .14, 0); a.rotation.z = s * .8; } const t = add(g, new THREE.TorusGeometry(.14, .04, 8, 20), M('#5E5A68'), 0, .3, .03); t.rotation.x = 1.3; ell(g, M('#8D8A97'), .12, .1, .02, 0, .02, .19); shot(g, '#b-closet img', .25); }
  { const g = grp(), h = add(g, heartGeo(), M('#FF6F88', { r: .4 })); h.scale.setScalar(.5); h.position.y = .16; for (const s of [-1, 1]) { tube(g, M('#FFFFFF'), [[s * .72, -.5, .1], [s * .66, -.2, .25], [s * .34, -.2, .42], [-s * .08, -.2 - s * .09, .46]], .11, 16, 10); } shot(g, '#b-hug img', .2); }
  r.dispose(); r.forceContextLoss && r.forceContextLoss();
}
// 옷장
const sheet = $('#sheet'); const openSheet = id => { document.querySelectorAll('.pane').forEach(p => p.hidden = p.id !== id); sheet.classList.add('on'); sheet.querySelector('.pane:not([hidden]) .x').focus({ preventScroll: true }); }, closeSheet = () => { sheet.classList.remove('on'); }; sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('.x')) closeSheet(); }); addEventListener('keydown', e => { if (e.key === 'Escape') { closeSheet(); closePops(); } });
function openCloset() { $('#name').value = S.name; for (const k in LOOKS) { const w = $('#o-' + k); w.textContent = ''; for (const [v, label, col] of LOOKS[k]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; if (col) { const i = document.createElement('i'); i.style.background = col; b.append(i); } b.append(label); b.setAttribute('aria-pressed', S.look[k] === v); b.onclick = () => { S.look[k] = v; C.setLook(S.look); C.boing(2.5); Sound.pop(); save(true); openCloset(); }; w.append(b); } } { const w = $('#o-voice'); w.textContent = ''; $('#vh').hidden = w.hidden = !Voice.t; for (const [v, label] of VOICES) { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = Voice.t && Voice.t.device ? { rounded: '발랄한 목소리', buttery: '차분한 목소리', glassy: '보통 목소리', airy: '아기 목소리' }[v] || label : label; b.setAttribute('aria-pressed', S.voice === v); b.onclick = () => { S.voice = Voice.name = v; Voice.stop(); save(true); syncVoice(); openCloset(); if (v) Voice.say('재혁아 잘자 사랑해❤️'); }; w.append(b); } } openSheet('p-closet'); }
$('#name').addEventListener('input', e => { S.name = e.target.value.trim().slice(0, 10) || NAME0; hud(); save(); });
// 인생네컷
let photoI = 0; const cvs = [], DEF = 5;
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const toCanvas = (img, max = 1200) => { const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c; };
async function loadPhoto(i) { const p = S.photos[i]; let c; try { if (p && p.id) c = toCanvas(await loadImg('/_blob/' + p.id)); else { const d = localStorage.getItem(LSK + '-p' + i); if (d) c = toCanvas(await loadImg(d)); } } catch (e) { } if (!c) try { c = toCanvas(await (PHOTOS ? loadImg(`photos/p${i}.jpg`).catch(() => drawnPhoto(i)) : drawnPhoto(i))); } catch (e) { return; } cvs[i] = c; RM.photos[i].set(c); }
function showPhoto() { const v = $('#pv'), c = cvs[photoI]; if (!c) return; v.width = c.width; v.height = c.height; v.getContext('2d').drawImage(c, 0, 0); }
function openPhoto(i) { photoI = i; $('#pmsg').textContent = ''; showPhoto(); Sound.pop(); openSheet('p-photo'); }
$('#file').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; const msg = $('#pmsg'), i = photoI; msg.textContent = '사진 붙이는 중…'; let c; const u = URL.createObjectURL(f); try { c = toCanvas(await loadImg(u)); } catch (x) { msg.textContent = '이 사진은 열 수 없어요. JPG나 PNG로 골라주세요.'; return; } finally { URL.revokeObjectURL(u); }
  cvs[i] = c; RM.photos[i].set(c); showPhoto(); let ok = false;
  if (assets) try { const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)), a = await assets.upload(blob); S.photos[i] = { id: a.id }; try { localStorage.removeItem(LSK + '-p' + i); } catch (x) { } await save(true); ok = true; } catch (x) { }
  if (!ok) try { const s = document.createElement('canvas'), k = Math.min(1, 900 / Math.max(c.width, c.height)); s.width = c.width * k; s.height = c.height * k; s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); localStorage.setItem(LSK + '-p' + i, s.toDataURL('image/jpeg', .8)); delete S.photos[i]; save(true); ok = true; } catch (x) { }
  msg.textContent = ok ? '벽에 붙였어요!' : '벽에 붙였지만 저장은 안 됐어요. 새로 열면 사라질 수 있어요.'; say(pick(['우리 때깔바', '계속 붙여놓장'])); gain({ happy: 5 }, 3);
});
// 채팅
let asking = false; $('#chat').addEventListener('submit', async e => { e.preventDefault(); const q = $('#msg').value.trim(); if (!q || asking) return; Sound.init(); $('#msg').value = ''; closePops(); if (/셀카|사진|얼굴\s*보여/.test(q) && !/말고|하지\s*마/.test(q) && !locked) { go('dayselfie'); return; } if (/고양이|냥이|애기\s*(뭐|어디|보)/.test(q) && !locked && !Cat.onBed) { go('petcat'); return; } if (/조용|시끄|그만\s*말|말\s*그만/.test(q)) { quietT = 25; ramble(['우씨', '알겠엉', '조용히 할겡', '…', '아니 근데 하나만', '사랑해'], true); quietT = 25; return; } if (/놀려|놀리/.test(q) && !/마|말/.test(q) && !locked) { focus = 5; go('tease'); return; } asking = true; chatQ = []; userT = 0; $('#send').disabled = true; focus = 3; say('음', 60); const love = LOVE_RE.test(q) || SELF_RE.test(q); const a = await Talk.reply(q.slice(0, 300), { name: S.name, act: S.actName, hunger: S.hunger, energy: S.energy }); asking = false; $('#send').disabled = false; Sound.pop(); const heavy = HEAVY.test(q), lines = a.split('\n').map(x => x.trim()).filter(Boolean); if (lines.length < 4 && !heavy) lines.push(...pick(MORE)); const total = lines.reduce((n, x) => n + gapOf(x), 2); chatHold = performance.now() + total * 1000; focus = total;
  const [mk, tz] = moodOf(a, HEAVY.test(q)), free = !act || ['idle', 'mutter', 'tease', 'reply', 'hello', 'music', 'study'].includes(act.key); if (free && !locked) go('reply', [a, mk, tz, total]); else if (act && act.key !== 'sleep' && !locked) { const E = (tz && SLY[mk]) || FACE[mk]; C.expr(E[0], E[1], E[2]); }
  ramble(lines, true); if (love) { burst('heart', 7, headTop(.4), 1.4); gain({ happy: 5 }, 3);  } else gain({ happy: 2 }, 2); });

// ── 카메라·루프 ──
const cv3 = { x: 0, z: 1, y: 1.8 };
let W = 0, H = 0; const resize = () => { W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; R3.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R3.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }; const sizer = new ResizeObserver(resize); sizer.observe(stage); resize();
function stepCam(dt) {
  if (!touch) { panT -= dt; if (panT < 0) panX = damp(panX, 0, 2.5, dt); } focus -= dt; const p = root.position, hidden = p.z < -2.6;
  const fz = focus > 0 && !hidden && !sheet.classList.contains('on') ? 1 : 0; cv3.z = damp(cv3.z, fz ? .8 : studying ? .84 : 1, 4, dt); const busyY = posture === 'chair' ? .55 : posture === 'bed' ? .35 : 0; cv3.y = damp(cv3.y, 1.98 + (sad || (tubeOn && posture !== 'bed') ? .3 : 0) + busyY * .5 + (1 - cv3.z) * .9, 4, dt);
  const want = clamp((posture === 'bed' ? -2.85 : posture === 'chair' ? 2.6 : p.x * .9 + camOff) + panX, -3.0, 2.75); cv3.x = damp(cv3.x, want, 4.5, dt);
  const hw = Math.max(3.95, 7.3 * cam.aspect) * cv3.z, D = Math.min(13, hw / cam.aspect / (2 * Math.tan(20 * PI / 180))), tz = .3; cam.position.set(cv3.x * .93, cv3.y + D * .165, tz + D); cam.lookAt(cv3.x, cv3.y, tz);
}
let thY = 140; const bv = V(), th = $('#think'), tctx = $('#tg').getContext('2d'); function stepBubble(dt) { bubT -= dt; th.classList.toggle('on', sad || tubeOn); th.classList.toggle('wish', sad); if (bubT < 0) bub.classList.remove('on'); C.skull.getWorldPosition(bv); if (posture === 'bed') bv.x += .2; bv.y += (posture === 'bed' ? 1.0 : C.look.frog ? 1.25 : 1.02) * K; bv.project(cam); const w = bub.offsetWidth / 2 + 10, x = (bv.x + 1) / 2 * W, y = (1 - bv.y) / 2 * H, X = clamp(x, w, W - w); bub.style.translate = `${X - bub.offsetWidth / 2}px ${Math.max(96, y - bub.offsetHeight - 8)}px`; { const tw = th.offsetWidth, tX = clamp(x, tw / 2 + 6, W - tw / 2 - 6), top = bubT > 0 ? y - bub.offsetHeight - 8 - th.offsetHeight * .82 : y - th.offsetHeight - 2; thY = damp(thY, Math.max(112, top), 12, dt); th.style.transform = `translate(${tX - tw / 2}px,${thY}px)`; } bub.style.setProperty('--tail', clamp(x - X + bub.offsetWidth / 2, 22, bub.offsetWidth - 22) + 'px'); }
let last = 0, tick = 0, scr = 0, wasStudy = false;
function frame(dt) {
  stepAct(dt); stepChat(dt); C.talking = Voice.speaking; C.update(dt); stepFX(dt);
  if (phone.visible && selfieOn) { phone.position.copy(C.arm.R.end.position); phone.position.y += .16; phone.position.z += .06; phone.rotation.set(-.12, -.3, PI / 2); } else if (phone.visible) { phone.rotation.set(0, 0, 0); phone.position.copy(C.arm.L.end.position).add(C.arm.R.end.position).multiplyScalar(.5); phone.position.z += .04; phone.position.y += .06; }
  RM.doorOpen = damp(RM.doorOpen, RM.doorT, 9, dt); RM.door.rotation.y = RM.doorOpen * 1.5; const b = RM.blanket; b.scale.y = damp(b.scale.y, RM.blanketH, 7, dt); b.position.x = damp(b.position.x, RM.blanketX, 7, dt); b.scale.x = RM.blanketX > .5 ? .86 : 1; b.position.y = .69 + b.scale.y * .2; RM.bear.position.y = .98 + (b.scale.y - .45) * .42; C.root.visible = !(locked && RM.doorOpen < .03);
  Cat.update(dt, !!(act && act.key === 'sleep' && posture === 'bed' && !selfieOn && !tubeOn)); { const v = Cat.pos().clone(); v.y += .95; v.project(cam); Cat.el.style.transform = `translate(${(v.x + 1) / 2 * W}px,${(1 - v.y) / 2 * H}px) translate(-50%,-100%)`; }
  DIM = damp(DIM, dimT, 2.5, dt); applyLight(); if (tubeOn) posture === 'bed' ? glow.position.set(-2.7, 1.5, -.6) : glow.position.set(root.position.x, 1.1, root.position.z + 1.1); else if (studying) glow.position.set(3.1, 2.1, -1.5); glow.intensity = damp(glow.intensity, tubeOn ? 1.1 : studying ? .5 : 0, 4, dt); RM.gem.rotation.y += dt; RM.bear.rotation.z = Math.sin(C.time * .8) * .02;
  if ((scr += dt) > .06) { scr = 0; if (studying) RM.drawScreen('claude', studyT); else if (wasStudy) RM.drawScreen('idle'); wasStudy = studying; if (tubeOn) drawVideo(tctx, 320, 180, C.time); } if (bopping) RM.led.material.emissive.setHSL((C.time * .12) % 1, .8, .6);
  if ((tick += dt) > 15) { tick = 0; S.hunger = Math.max(0, S.hunger - 1.1); S.energy = Math.max(0, S.energy - (act && act.key === 'sleep' ? 0 : .5)); hud(); save(true); if (!studying) RM.drawScreen('idle'); RM.setSky(hourNow()); }
  stepCam(dt); stepBubble(dt); stepSelfie(); R3.render(scene, cam);
}
function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (!document.hidden && !window.__pause) frame(dt); }
function boot() {
  buildProps();
  try { const o = JSON.parse(localStorage.getItem(LSK)); lsT = o && o.t || 0; applySave(o); } catch (e) { } C.setLook(S.look);  hud(); setStatus('idle'); thumbs(); for (let i = 0; i < DEF; i++) loadPhoto(i); Talk.init(); Voice.onReady = () => { syncVoice(); if (!$('#p-closet').hidden && sheet.classList.contains('on')) openCloset(); }; Voice.init();
  const h = window.claude && claude.hot; if (h) { h.snapshot && h.snapshot(() => ({ draft: $('#msg').value })); const d = x => { if (x && x.draft) { $('#msg').value = x.draft; $('#dock').classList.add('chatting'); } }; h.ready ? h.ready(d) : d(h.data); }
  document.fonts && document.fonts.load('20px Jua', '화장실GG').then(() => { RM.setSign(false); RM.drawScreen('idle'); RM.neonTex.redraw(RM.neonDraw); RM.posters.forEach(p => p.material.map.redraw(p.userData.f)); }).catch(() => { });
  if (US.special()) { say(US.special(), 7); setTimeout(() => { burst('heart', 12, headTop(.4), 1.8); burst('star', 8, headTop(.4), 2.2); }, 600); } else greet(); let away = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { Voice.stop(); away = Date.now(); save(true); } else if (away && Date.now() - away > 18e4 && !locked && !(act && act.key === 'sleep')) greet(); }); requestAnimationFrame(loop); $('#load').classList.add('gone'); setTimeout(() => $('#hint').classList.add('gone'), 9000);
}
boot();
