// 클레이 재질·도형 도우미
THREE.ColorManagement.legacyMode = false;
const TAU = Math.PI * 2, PI = Math.PI;
const clamp = THREE.MathUtils.clamp, rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

const BUMP = (() => { // 손자국 같은 눌림
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) {
    const x = Math.random() * 256, y = Math.random() * 256, r = 14 + Math.random() * 34, d = Math.random() < .5 ? 60 : 190;
    for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) {
      const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      q.addColorStop(0, `rgba(${d},${d},${d},.3)`); q.addColorStop(1, 'rgba(128,128,128,0)');
      g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
})();
function clayPatch(m, rim) { // 가장자리가 몽글하게 빛나는 효과
  m.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      float rimF = 1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0);
      gl_FragColor.rgb += pow(rimF, 2.4) * ${rim.toFixed(3)} * vec3(1.0, .93, .86);`);
  };
  m.customProgramCacheKey = () => 'clay' + rim;
}
const matCache = {};
function M(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!o.own && matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? .74, metalness: o.m ?? 0, bumpMap: o.nb ? null : BUMP, bumpScale: o.b ?? .012,
    emissive: o.em || 0, emissiveIntensity: o.ei ?? 1, transparent: o.op !== undefined, opacity: o.op ?? 1, side: o.ds ? THREE.DoubleSide : THREE.FrontSide });
  clayPatch(m, o.rim ?? .13);
  if (!o.own) matCache[key] = m;
  return m;
}
const SPH = new THREE.SphereGeometry(1, 26, 20);
function add(p, geo, mat, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z);
  m.castShadow = cast; m.receiveShadow = true; p && p.add(m); return m;
}
function ell(p, mat, sx, sy, sz, x = 0, y = 0, z = 0) { const m = add(p, SPH, mat, x, y, z); m.scale.set(sx, sy, sz); return m; }
function rbox(w, h, d, r = .08, seg = 5) { // 모서리가 둥근 상자
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(1, 1, 1, seg * 2, seg * 2, seg * 2), p = g.attributes.position, n = g.attributes.normal;
  const H = [w / 2 - r, h / 2 - r, d / 2 - r], v = V(), q = V(), nn = V();
  const remap = (t, full, half) => { // 분할을 모서리에 몰아서 둥글게
    const s = Math.sign(t), a = Math.abs(t) * 2, e = .5;
    return s * (a < e ? half * a / e : half + r * Math.tan((a - e) / (1 - e) * PI / 4));
  };
  for (let i = 0; i < p.count; i++) {
    v.set(remap(p.getX(i), w, H[0]), remap(p.getY(i), h, H[1]), remap(p.getZ(i), d, H[2]));
    q.set(clamp(v.x, -H[0], H[0]), clamp(v.y, -H[1], H[1]), clamp(v.z, -H[2], H[2]));
    nn.subVectors(v, q); if (nn.lengthSq() < 1e-9) nn.set(n.getX(i), n.getY(i), n.getZ(i)); nn.normalize();
    v.copy(q).addScaledVector(nn, r); p.setXYZ(i, v.x, v.y, v.z); n.setXYZ(i, nn.x, nn.y, nn.z);
  }
  return g;
}
const box = (p, mat, w, h, d, x, y, z, r) => add(p, rbox(w, h, d, r), mat, x, y, z);
const cyl = (p, mat, rt, rb, h, x = 0, y = 0, z = 0, seg = 28) => add(p, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);
function puck(p, mat, r, h, x = 0, y = 0, z = 0, b = .05) { // 둥글납작한 판
  const pts = [new THREE.Vector2(0, -h / 2)];
  for (let i = 0; i <= 6; i++) { const a = -PI / 2 + i / 6 * PI / 2; pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b)); }
  for (let i = 0; i <= 6; i++) { const a = i / 6 * PI / 2; pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b)); }
  pts.push(new THREE.Vector2(0, h / 2));
  return add(p, new THREE.LatheGeometry(pts, 36), mat, x, y, z);
}
function tube(p, mat, pts, r, seg = 18, rad = 8) {
  const c = new THREE.CatmullRomCurve3(pts.map(a => V(...a))), m = add(p, new THREE.TubeGeometry(c, seg, r, rad), mat);
  for (const e of [pts[0], pts[pts.length - 1]]) { const s = ell(m, m.material, r, r, r, ...e); s.castShadow = false; }
  return m;
}
const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p && p.add(g); return g; };
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.redraw = f => { f(g, w, h); t.needsUpdate = true; }; return t;
}
const plane = (p, tex, w, h, x, y, z, o = {}) => {
  const m = add(p, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: .8, transparent: !!o.tr, emissive: o.em ? 0xffffff : 0, emissiveMap: o.em ? tex : null, emissiveIntensity: o.em || 0 }), x, y, z, false); return m;
};
