// core.js: tiện ích, vật liệu truyện tranh, bộ dựng khối (Kit), khâu hậu kỳ (viền mực, loé sáng)
'use strict';
const T3 = THREE, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const angDiff = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const pick = a => a[Math.random() * a.length | 0];
function Rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- biến dùng chung cho mọi vật liệu ----------
const U = {
  time: { value: 0 }, glow: { value: 0 }, wet: { value: 0 }, refl: { value: null },
  res: { value: new T3.Vector2(1, 1) }, gust: { value: 1 }, rain: { value: 0 }
};
const FAR = 420;

const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;

const gradTex = (() => {
  const d = new Uint8Array([88, 88, 92, 104, 176, 232, 255, 255]);
  const t = new T3.DataTexture(d, 8, 1, T3.RedFormat);
  t.minFilter = t.magFilter = T3.LinearFilter; t.needsUpdate = true; return t;
})();

// Vật liệu chính. aG: 0..n phát sáng ban đêm, -1 = nhuộm theo màu từng bản sao, -0.25 = lá cây đung đưa
function comicMat(o = {}) {
  const m = new T3.MeshToonMaterial({ vertexColors: true, gradientMap: gradTex, map: o.map || null, side: o.side || T3.FrontSide, transparent: !!o.alpha, alphaTest: o.alpha ? .4 : 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTime: U.time, uGlow: U.glow, uWet: U.wet, uRefl: U.refl, uRes: U.res, uGust: U.gust, uRain: U.rain });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aG;varying float vG;varying vec3 vWP;uniform float uTime,uGust;
${o.crowd ? 'attribute vec2 aL;attribute vec2 iP;' : ''}`)
      .replace('#include <color_vertex>', o.crowd ? `vColor=color; if(aG<-.5) vColor*=instanceColor;` : '#include <color_vertex>')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vG=aG;
${o.crowd ? `if(aL.y!=0.){float an=sin(uTime*7.+iP.x)*aL.y*iP.y;float c=cos(an),q=sin(an);vec2 k=vec2(transformed.y-aL.x,transformed.z);transformed.y=aL.x+k.x*c-k.y*q;transformed.z=k.x*q+k.y*c;}
transformed.y+=abs(sin(uTime*7.+iP.x))*.03*iP.y;` : ''}
if(aG<-.1&&aG>-.5){vec3 q=(modelMatrix*vec4(transformed,1.)).xyz;transformed.xz+=vec2(sin(uTime*1.3+q.x*.6+q.y),cos(uTime*1.1+q.z*.7))*.07*uGust;}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vWP=(modelMatrix*q).xyz;}`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
layout(location=1) out vec4 gN;varying float vG;varying vec3 vWP;uniform float uTime,uGlow,uWet,uRain;uniform sampler2D uRefl;uniform vec2 uRes;${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
${o.ground ? `
float wetK=0.;float n1=vn(vWP.xz*.35),n2=vn(vWP.xz*6.);
if(vG<.5){diffuseColor.rgb*=.86+.2*n1+.1*n2;float cr=abs(vn(vWP.xz*.55+7.)-.5);diffuseColor.rgb*=1.-.22*smoothstep(.02,.0,cr)*step(.55,vn(vWP.xz*.07));wetK=.35+.65*smoothstep(.35,.62,n1);}
else if(vG<1.5){vec2 g=fract(vWP.xz/.8);vec2 id=floor(vWP.xz/.8);float ln=step(.05,g.x)*step(.05,g.y);diffuseColor.rgb*=(.9+.16*h21(id))*mix(.74,1.,ln);wetK=.3;}
else if(vG<2.5){diffuseColor.rgb*=.8+.3*n1+.22*step(.62,n2);}
else {float w=vn(vWP.xz*vec2(.5,1.6)+vec2(uTime*.35,uTime*.1));diffuseColor.rgb*=.75+.5*w;diffuseColor.rgb+=vec3(.5)*smoothstep(.72,.76,vn(vWP.xz*vec2(.9,3.)+vec2(uTime*.6,0.)))*.35;wetK=uGlow>.3?1.:.0;}` : `
diffuseColor.rgb*=.93+.13*vn(vWP.xy*1.7+vWP.zz*1.3);
diffuseColor.rgb*=mix(.72,1.,smoothstep(-.1,1.5,abs(vWP.y)));`}`)
      .replace('#include <emissivemap_fragment>', `
${o.ground ? '' : (o.sign ? 'totalEmissiveRadiance+=diffuseColor.rgb*(.06+max(vG,0.)*uGlow);' : 'if(vG>0.)totalEmissiveRadiance+=vColor.rgb*vG*uGlow;')}`)
      .replace('#include <dithering_fragment>', `
${o.ground ? `if(uWet>0.){vec2 sc=gl_FragCoord.xy/uRes;float r=vn(vWP.xz*3.+uTime*.6)-.5;sc+=vec2(r*.012,r*.03);vec3 rf=texture(uRefl,sc).rgb;float fr=pow(1.-clamp(normalize(vViewPosition).y*1.,0.,1.),2.);gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*.55+rf,uWet*wetK*(.3+.4*fr));}
if(uRain>0.&&vViewPosition.z<26.){for(int i=0;i<2;i++){vec2 g=vWP.xz*(1.5+float(i)*.9)+float(i)*3.7;vec2 id=floor(g);float h=h21(id);float t=fract(uTime*1.5+h*9.);vec2 q=fract(g)-.5-(vec2(h21(id+3.),h21(id+9.))-.5)*.4;gl_FragColor.rgb+=vec3(.26,.29,.33)*step(.45,h)*smoothstep(.035,.0,abs(length(q)-t*.24))*(1.-t)*uRain*(1.-vViewPosition.z/26.);}}` : ''}
gN=vec4(normalize(vNormal).xy*.5+.5,vViewPosition.z/${FAR.toFixed(1)},1.);`);
  };
  m.customProgramCacheKey = () => JSON.stringify([o.crowd, o.ground, o.sign, o.alpha]);
  return m;
}

function fxMat(vert, frag, uniforms, o = {}) {
  return new T3.ShaderMaterial(Object.assign({ glslVersion: T3.GLSL3, uniforms, vertexShader: vert, fragmentShader: `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;${NOISE}\n` + frag }, o));
}

// ---------- Kit: gộp hàng nghìn khối nhỏ vào vài lưới lớn ----------
const GEO = {
  box: new T3.BoxGeometry(1, 1, 1),
  ball: new T3.SphereGeometry(1, 14, 10),
  blob: new T3.IcosahedronGeometry(1, 1).toNonIndexed(),
  quad: new T3.PlaneGeometry(1, 1)
};
GEO.blobS = new T3.SphereGeometry(1, 9, 7); GEO.tiny = new T3.SphereGeometry(1, 5, 4);
GEO.ballM = new T3.SphereGeometry(1, 10, 7);
const LO = { on: false, mid: false, ct: false, xa: 80, bong: 12 }; // bật khi dựng mẫu đám đông để giảm số tam giác
const cylCache = {};
const cylGeo = (r0, r1, seg, open) => cylCache[[r0, r1, seg, open]] || (cylCache[[r0, r1, seg, open]] = new T3.CylinderGeometry(r1, r0, 1, seg, 1, !!open));
const _c = new T3.Color(), _v = new T3.Vector3(), _n = new T3.Vector3(), _nm = new T3.Matrix3(), _q = new T3.Quaternion(), _e = new T3.Euler();
const linCache = {};
const lin = c => { if (Array.isArray(c)) return c; let r = linCache[c]; if (!r) { _c.set(c); r = linCache[c] = [_c.r, _c.g, _c.b]; } return r; };
const shade = (c, k) => { const a = lin(c); return [a[0] * k, a[1] * k, a[2] * k]; };

class Kit {
  constructor() { this.b = {}; this.m = new T3.Matrix4(); this.limb0 = null; }
  bucket(n) { return this.b[n] || (this.b[n] = { p: [], n: [], c: [], g: [], u: [], l: [], i: [] }); }
  at(x, y, z, ry, fn, s = 1) {
    const o = this.m.clone();
    this.m.multiply(new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromAxisAngle(new T3.Vector3(0, 1, 0), ry || 0), new T3.Vector3(s, s, s)));
    fn(); this.m = o; return this;
  }
  rot(rx, ry, rz, fn) { const o = this.m.clone(); this.m.multiply(new T3.Matrix4().makeRotationFromEuler(new T3.Euler(rx, ry, rz))); fn(); this.m = o; return this; }
  geo(g, mat, color, o = {}) {
    const M = this.m.clone().multiply(mat); let to = o.to || 'base';
    if (LO.ct && to === 'base') { // món nhỏ hoặc mảnh cho vào lớp chi tiết, ở xa thì ẩn
      if (!g.boundingBox) g.computeBoundingBox(); const B = g.boundingBox, e = M.elements, d = [Math.hypot(e[0], e[1], e[2]) * (B.max.x - B.min.x), Math.hypot(e[4], e[5], e[6]) * (B.max.y - B.min.y), Math.hypot(e[8], e[9], e[10]) * (B.max.z - B.min.z)].sort((a, b) => a - b); if (d[2] < 1.15 || (d[1] < .13 && d[2] < 9)) to = 'ct';
    }
    const b = this.bucket(to), base = b.p.length / 3;
    _nm.getNormalMatrix(M);
    const P = g.attributes.position, N = g.attributes.normal, UV = g.attributes.uv, c = lin(color || '#fff'), uv = o.uv, l = this.limb0;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i).applyMatrix4(M); b.p.push(_v.x, _v.y, _v.z);
      _n.fromBufferAttribute(N, i).applyMatrix3(_nm).normalize(); b.n.push(_n.x, _n.y, _n.z);
      let k = 1; if (o.jit) k = 1 + (Math.sin(i * 12.9898) * 43758.5453 % 1) * o.jit;
      if (o.top) k *= lerp(o.top, 1, clamp(P.getY(i) * .5 + .5, 0, 1));
      b.c.push(c[0] * k, c[1] * k, c[2] * k); b.g.push(o.g || 0);
      if (uv) b.u.push(lerp(uv[0], uv[2], UV.getX(i)), lerp(uv[1], uv[3], UV.getY(i))); else b.u.push(0, 0);
      b.l.push(l ? l[0] : 0, l ? l[1] : 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) b.i.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) b.i.push(base + i);
    return this;
  }
  mat(x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) { return new T3.Matrix4().compose(new T3.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)).clone(), new T3.Vector3(sx, sy, sz)); }
  // khối hộp: y là đáy
  box(x, y, z, w, h, d, c, o = {}) { return this.geo(GEO.box, this.mat(x, y + h / 2, z, w, h, d, o.rx, o.ry, o.rz), c, o); }
  ball(x, y, z, rx, ry, rz, c, o = {}) { return this.geo(LO.on ? (Math.max(rx, ry ?? rx) < .06 ? GEO.tiny : GEO.blobS) : o.low ? GEO.blobS : LO.mid ? GEO.ballM : GEO.ball, this.mat(x, y, z, rx, ry ?? rx, rz ?? rx, o.rx, o.ry, o.rz), c, o); }
  cyl(x, y, z, r0, r1, h, c, o = {}) { return this.geo(cylGeo(r0, r1, o.seg || (LO.mid ? 8 : 12), o.open), this.mat(x, y + h / 2, z, 1, h, 1, o.rx, o.ry, o.rz), c, o); }
  quad(x, y, z, w, h, c, o = {}) { return this.geo(GEO.quad, this.mat(x, y, z, w, h, 1, o.rx, o.ry, o.rz), c, o); }
  // đoạn ống nối hai điểm, dùng cho tay chân, khung xe, dây điện
  limb(a, b, r0, r1, c, o = {}) {
    const A = new T3.Vector3(...a), B = new T3.Vector3(...b), d = B.clone().sub(A), L = d.length() || .001;
    const q = new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize());
    this.geo(cylGeo(r0, r1, LO.on ? 6 : o.seg || (LO.mid ? 6 : 9), o.open), new T3.Matrix4().compose(A.add(B).multiplyScalar(.5), q, new T3.Vector3(1, L, 1)), c, o);
    if (o.cap !== 0) { this.ball(a[0], a[1], a[2], r0, r0, r0, c, { low: 1, ...o }); this.ball(b[0], b[1], b[2], r1, r1, r1, c, { low: 1, ...o }); }
    return this;
  }
  torus(x, y, z, R, r, c, o = {}) { const k = 'T' + [R, r, o.arc, o.ts, LO.on]; const g = cylCache[k] || (cylCache[k] = new T3.TorusGeometry(R, r, LO.on ? 4 : 7, LO.on ? 11 : o.ts || 20, o.arc || TAU)); return this.geo(g, this.mat(x, y, z, 1, 1, 1, o.rx, o.ry, o.rz), c, o); }
  // mặt dốc / mái: hộp có đỉnh thu lại
  prism(x, y, z, w, h, d, tw, td, c, o = {}) {
    const a = w / 2, b = d / 2, e = tw / 2, f = td / 2, g = new T3.BufferGeometry();
    const v = [[-a, 0, b], [a, 0, b], [e, h, f], [-e, h, f], [a, 0, -b], [-a, 0, -b], [-e, h, -f], [e, h, -f]], F = [[0, 1, 2, 3], [4, 5, 6, 7], [1, 4, 7, 2], [5, 0, 3, 6], [3, 2, 7, 6], [5, 4, 1, 0]], P = [];
    for (const q of F) for (const i of [0, 1, 2, 0, 2, 3]) P.push(...v[q[i]]);
    g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
    return this.geo(g, this.mat(x, y, z, 1, 1, 1, o.rx, o.ry, o.rz), c, o);
  }
  sign(x, y, z, w, h, s, o = {}) { return this.geo(GEO.quad, this.mat(x, y, z, w, h, 1, o.rx, o.ry, o.rz), '#fff', { to: o.to || 'sign', uv: s, g: o.g ?? .55 }); }
  build(mats, shadow = true) {
    const G = new T3.Group();
    for (const n in this.b) {
      const b = this.b[n]; if (!b.p.length) continue;
      const g = new T3.BufferGeometry();
      g.setAttribute('position', new T3.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(b.n, 3));
      g.setAttribute('color', new T3.Float32BufferAttribute(b.c, 3)); g.setAttribute('aG', new T3.Float32BufferAttribute(b.g, 1));
      g.setAttribute('uv', new T3.Float32BufferAttribute(b.u, 2));
      if (n === 'crowd') g.setAttribute('aL', new T3.Float32BufferAttribute(b.l, 2));
      g.setIndex(b.i); const m = new T3.Mesh(g, mats[n === 'ct' ? 'base' : n]);
      m.castShadow = shadow && n !== 'ground'; m.receiveShadow = true; m.name = n; G.add(m);
    }
    return G;
  }
}

// ---------- Bảng hiệu: vẽ chữ lên một tấm ảnh lớn dùng chung ----------
const Atlas = {
  S: 4096, W: 1024, H: 256, n: 0, map: {}, cv: null,
  reset() { this.n = 0; this.map = {}; this.g.fillStyle = '#ccc'; this.g.fillRect(0, 0, this.S, this.S); },
  init() { this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = this.S; this.g = this.cv.getContext('2d'); this.g.fillStyle = '#ccc'; this.g.fillRect(0, 0, this.S, this.S); this.tex = new T3.CanvasTexture(this.cv); this.tex.colorSpace = T3.SRGBColorSpace; this.tex.anisotropy = 8; },
  cell(key, draw) {
    if (this.map[key]) return this.map[key];
    if (this.n >= 64) return Object.values(this.map)[0];
    const cx = this.n % 4, cy = this.n / 4 | 0; this.n++;
    const g = this.g, x = cx * this.W, y = cy * this.H; g.save(); g.beginPath(); g.rect(x, y, this.W, this.H); g.clip(); g.translate(x, y); draw(g, this.W, this.H); g.restore();
    const e = 3; return this.map[key] = [(x + e) / this.S, 1 - (y + this.H - e) / this.S, (x + this.W - e) / this.S, 1 - (y + e) / this.S];
  },
  // kiểu biển hiệu vẽ tay: nền, viền, chữ có bóng khối
  text(t, bg = '#c9281c', fg = '#ffe07a', sub = '', edge = '#5c1010', font = 'Paytone One') {
    return this.cell([t, bg, fg, sub].join('|'), (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = fg; g.lineWidth = 7; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 2; g.strokeRect(26, 26, w - 52, h - 52);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      let s = sub ? 118 : 150; g.font = `${s}px "${font}"`; const tw = g.measureText(t).width; if (tw > w - 110) { s *= (w - 110) / tw; g.font = `${s}px "${font}"`; }
      const y = sub ? h * .42 : h * .54;
      g.fillStyle = edge; for (let i = 9; i > 0; i--) g.fillText(t, w / 2 + i * .8, y + i);
      g.lineJoin = 'round'; g.strokeStyle = edge; g.lineWidth = 9; g.strokeText(t, w / 2, y); g.fillStyle = fg; g.fillText(t, w / 2, y);
      if (sub) { g.font = `800 44px "Be Vietnam Pro"`; g.fillStyle = '#fff'; g.fillText(sub, w / 2, h * .8); }
      g.globalAlpha = .1; g.fillStyle = '#3a1a10'; for (let i = 0; i < 40; i++) { const a = (i * 97) % w, b2 = (i * 53) % h; g.fillRect(a, b2, 3 + i % 9, 1 + i % 4); } g.globalAlpha = 1;
    });
  }
};

// ---------- Hậu kỳ ----------
class Gfx {
  constructor(canvas) {
    this.r = new T3.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.r.autoClear = false; this.r.shadowMap.enabled = true; this.r.shadowMap.type = T3.PCFSoftShadowMap; this.r.info.autoReset = false;
    this.scene = new T3.Scene(); this.root = new T3.Group(); this.scene.add(this.root);
    this.cam = new T3.PerspectiveCamera(50, 16 / 9, .15, FAR); this.scale = 1; this.q = 'cao';
    this.sun = new T3.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.hemi = new T3.HemisphereLight('#fff', '#888', 1.5);
    const sc = this.sun.shadow.camera; sc.left = sc.bottom = -52; sc.right = sc.top = 52; sc.near = 1; sc.far = 220; this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .05;
    this.scene.add(this.sun, this.sun.target, this.hemi); this.sunDir = new T3.Vector3(.5, .8, .3);
    this.scene.fog = new T3.Fog('#fff', 60, 260);
    this.qs = new T3.Scene(); this.qc = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new T3.Mesh(new T3.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.qs.add(this.quad);
    const V = 'out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', F = (f, u) => new T3.ShaderMaterial({ glslVersion: T3.GLSL3, vertexShader: V, fragmentShader: 'in vec2 v;layout(location=0) out vec4 o;' + f, uniforms: u, depthTest: false, depthWrite: false });
    this.mDown = F('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 k=vec2(i%2,i/2)*2.-1.;c+=min(texture(t,v+k*px).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.85,1.5,l),1.);}', { t: { value: null }, px: { value: new T3.Vector2() } });
    this.mBlur = F('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture(t,v).rgb*.227;c+=(texture(t,v+d*1.38).rgb+texture(t,v-d*1.38).rgb)*.316;c+=(texture(t,v+d*3.23).rgb+texture(t,v-d*3.23).rgb)*.07;o=vec4(c,1.);}', { t: { value: null }, d: { value: new T3.Vector2() } });
    this.post = { bloom: .5, sat: 1.12, con: 1.06, vig: .3, dof: 0, focus: 6, speed: 0, tint: new T3.Vector3(1, 1, 1), fade: 0 };
    this.mPost = F(`uniform sampler2D t,n,b;uniform vec2 px;uniform float bloom,sat,con,vig,ink,speed,dof,focus,fade;uniform vec3 tint;
void main(){
 vec4 g=texture(n,v);float d=g.z*${FAR}.;
 vec2 e=px*ink;vec4 a=texture(n,v+vec2(e.x,0.)),c=texture(n,v-vec2(e.x,0.)),f=texture(n,v+vec2(0.,e.y)),h=texture(n,v-vec2(0.,e.y));
 float dc=max(d,.3);float lap=abs(a.z+c.z-2.*g.z)+abs(f.z+h.z-2.*g.z);
 float ed=smoothstep(.03,.075,lap*${FAR}./dc);
 float nd=length(a.xy-c.xy)+length(f.xy-h.xy);float en=smoothstep(.35,.8,nd);
 float fd=1.-smoothstep(35.,120.,min(d,min(min(a.z,c.z),min(f.z,h.z))*${FAR}.));
 float k=max(ed,en*.75)*mix(.12,1.,fd);
 vec3 col=texture(t,v).rgb;
 float coc=dof*smoothstep(.12,1.1,abs(d-focus)/max(focus,1.))*step(.001,dof);
 if(dof>0.&&coc>.02){vec3 s=col;float w=1.;for(int i=0;i<20;i++){float q=float(i)+.5;float r=sqrt(q/20.)*coc*11.;float an=q*2.39996;vec2 uv2=v+vec2(cos(an),sin(an))*r*px;float dd=texture(n,uv2).z*${FAR}.;float ww=dd>focus*1.1?1.:(dd<d-1.?.05:1.);s+=min(texture(t,uv2).rgb,vec3(3.))*ww;w+=ww;}col=s/w;k*=1.-coc;}
 if(speed>.01){vec2 dir=(v-.5);float rr=smoothstep(.22,.75,length(dir));vec3 s=col;for(int i=1;i<5;i++)s+=texture(t,v-dir*float(i)*.012*speed*rr).rgb;col=mix(col,s/5.,rr);}
 col=mix(col,vec3(.055,.025,.06),k*.9);
 col+=texture(b,v).rgb*bloom;col*=tint;
 col=col*(1.+col*.12)/(1.+col*.42)*1.24;
 float l=dot(col,vec3(.3,.59,.11));col=max(mix(vec3(l),col,sat),0.);
 col=pow(col,vec3(1./2.2));col=clamp((col-.5)*con+.5,0.,1.);
 float vg=smoothstep(.95,.35,length((v-.5)*vec2(1.05,1.)));col*=mix(1.,vg,vig);
 o=vec4(col*(1.-fade),1.);}`, { t: { value: null }, n: { value: null }, b: { value: null }, px: { value: new T3.Vector2() }, ink: { value: 1.2 }, bloom: { value: .5 }, sat: { value: 1 }, con: { value: 1 }, vig: { value: 0 }, speed: { value: 0 }, dof: { value: 0 }, focus: { value: 5 }, fade: { value: 0 }, tint: { value: this.post.tint } });
    this.setQuality('cao');
  }
  setQuality(q) {
    this.q = q; this.Q = { nhe: { px: 1000000, ms: 0, sh: 1024, bloom: 0, refl: .2 }, vua: { px: 1500000, ms: 2, sh: 2048, bloom: 1, refl: .3 }, cao: { px: 2200000, ms: 4, sh: 3072, bloom: 1, refl: .5 } }[q] || {};
    LO.xa = { nhe: 22, vua: 50, cao: 85 }[q] || 85; LO.bong = { nhe: -99, vua: 0, cao: 14 }[q] ?? 14; LO.to = { nhe: 4, vua: 26, cao: 60 }[q] || 60;
    this.sun.shadow.mapSize.set(this.Q.sh, this.Q.sh); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.scale = 1; if (this.cw) this.resize(this.cw, this.ch, true);
  }
  resize(w, h, force) {
    const dpr = Math.min(devicePixelRatio || 1, 2); let a = w * dpr, b = h * dpr; const k = Math.min(1, Math.sqrt(this.Q.px / (a * b))) * this.scale; a = Math.max(2, Math.round(a * k)); b = Math.max(2, Math.round(b * k)); this.cw = w; this.ch = h;
    if (!force && a === this.w && b === this.h) return; this.w = a; this.h = b;
    this.r.setPixelRatio(1); this.r.setSize(a, b, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    for (const t of [this.rt, this.b1, this.b2, this.rr]) t?.dispose();
    this.rt = new T3.WebGLMultipleRenderTargets(a, b, 2, { type: T3.HalfFloatType, samples: this.Q.ms, minFilter: T3.LinearFilter, magFilter: T3.LinearFilter });
    const mk = (x, y, dep) => new T3.WebGLRenderTarget(Math.max(2, x | 0), Math.max(2, y | 0), { type: T3.HalfFloatType, depthBuffer: !!dep });
    this.b1 = mk(a / 4, b / 4); this.b2 = mk(a / 4, b / 4); this.rr = mk(a * (this.Q.refl || .1), b * (this.Q.refl || .1), true); U.refl.value = this.rr.texture; U.res.value.set(a, b);
  }
  pass(m, rt) { this.quad.material = m; this.r.setRenderTarget(rt || null); this.r.render(this.qs, this.qc); }
  render(focusPos) {
    const r = this.r; r.info.reset();
    const p = focusPos, s = 104 / this.Q.sh; // bóng đổ bám theo xe, làm tròn theo điểm ảnh để không rung
    const hy = p.y ? Math.round(p.y / 3) * 3 : 0; this.sun.target.position.set(Math.round(p.x / s) * s, hy, Math.round(p.z / s) * s); this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 110);
    if (U.wet.value > 0 && this.Q.refl) {
      this.root.scale.y = -1; this.root.position.y = 2 * (p.gy || 0); this.root.updateMatrixWorld(true); const hid = []; this.root.traverse(o => { if ((o.name === 'ground' || o.userData.noRefl || o.userData.xa > 6) && o.visible) { o.visible = false; hid.push(o); } });
      const far = this.cam.far; this.cam.far = 75; this.cam.updateProjectionMatrix(); const w = U.wet.value; U.wet.value = 0; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rr); r.clear(); r.render(this.scene, this.cam); r.shadowMap.autoUpdate = true; U.wet.value = w; this.cam.far = far; this.cam.updateProjectionMatrix();
      hid.forEach(o => o.visible = true); this.root.scale.y = 1; this.root.position.y = 0; this.root.updateMatrixWorld(true);
    }
    r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, this.cam);
    const q = this.post, u = this.mPost.uniforms;
    if (this.Q.bloom && q.bloom > .01) {
      this.mDown.uniforms.t.value = this.rt.texture[0]; this.mDown.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.mDown, this.b1);
      const B = this.mBlur.uniforms; for (let i = 0; i < 2; i++) { const k = 1 + i * 1.6; B.t.value = this.b1.texture; B.d.value.set(k * 4 / this.w, 0); this.pass(this.mBlur, this.b2); B.t.value = this.b2.texture; B.d.value.set(0, k * 4 / this.h); this.pass(this.mBlur, this.b1); }
    }
    u.t.value = this.rt.texture[0]; u.n.value = this.rt.texture[1]; u.b.value = this.b1.texture; u.px.value.set(1 / this.w, 1 / this.h); u.ink.value = clamp(this.h / 900, .8, 1.6);
    for (const k of ['sat', 'con', 'vig', 'speed', 'dof', 'focus', 'fade']) u[k].value = q[k]; u.bloom.value = this.Q.bloom ? q.bloom : 0;
    this.pass(this.mPost, null);
  }
}

// ---------- Hạt: khói, tia sáng, lá, mưa ----------
class Particles {
  constructor(root, max = 700) {
    this.max = max; this.a = []; const g = this.g = new T3.InstancedBufferGeometry(); g.setAttribute('position', GEO.quad.attributes.position); g.setAttribute('uv', GEO.quad.attributes.uv); g.setIndex(GEO.quad.index);
    this.pA = new T3.InstancedBufferAttribute(new Float32Array(max * 4), 4); this.cA = new T3.InstancedBufferAttribute(new Float32Array(max * 4), 4); this.kA = new T3.InstancedBufferAttribute(new Float32Array(max * 2), 2);
    for (const x of [this.pA, this.cA, this.kA]) x.setUsage(T3.DynamicDrawUsage); g.setAttribute('iPos', this.pA); g.setAttribute('iCol', this.cA); g.setAttribute('iK', this.kA);
    this.m = new T3.Mesh(g, fxMat(`in vec4 iPos,iCol;in vec2 iK;out vec2 q;out vec4 c;out float kd;void main(){q=uv*2.-1.;c=iCol;kd=iK.x;vec4 v=viewMatrix*vec4(iPos.xyz,1.);float a=iK.y;vec2 p=position.xy*2.;if(kd>2.5)p.x*.06;p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;if(kd>2.5&&kd<3.5)p=vec2(position.x*.05,position.y*2.4);v.xy+=p*iPos.w;gl_Position=projectionMatrix*v;}`.replace('if(kd>2.5)p.x*.06;', ''),
      `in vec2 q;in vec4 c;in float kd;void main(){float r=length(q),a=1.;
if(kd<.5)a=smoothstep(1.,.86,r);else if(kd<1.5)a=pow(max(0.,1.-r),2.);else if(kd<2.5){a=step(abs(q.y),.42*(1.-q.x*q.x));}else if(kd<3.5)a=.55;else{float s=abs(q.x)*abs(q.y);a=step(s,.05*(1.-r));}
if(a*c.a<.01)discard;o0=vec4(c.rgb,a*c.a);o1=vec4(0.);}`, {}, { transparent: true, depthWrite: false }));
    this.m.frustumCulled = false; this.m.renderOrder = 5; this.m.userData.noRefl = 1; root.add(this.m);
  }
  add(o) { if (this.a.length >= this.max) this.a.shift(); this.a.push(Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, s0: .1, s1: .3, t: 0, life: 1, c: [1, 1, 1], a: 1, k: 0, r: 0, vr: 0 }, o)); }
  burst(n, o, sp) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, e = Math.random(); this.add({ ...o, vx: Math.cos(a) * sp * e, vz: Math.sin(a) * sp * e, vy: sp * (.3 + Math.random() * .8), c: o.cs ? pick(o.cs) : o.c, r: Math.random() * 6, vr: (Math.random() - .5) * 8 }); } }
  update(dt) {
    let n = 0; this.a = this.a.filter(p => (p.t += dt) < p.life);
    for (const p of this.a) { p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.vr * dt; if (p.y < .03 && p.g > 0) { p.y = .03; p.vy *= -.3; p.vx *= .7; p.vz *= .7; } const k = p.t / p.life; this.pA.setXYZW(n, p.x, p.y, p.z, lerp(p.s0, p.s1, k)); this.cA.setXYZW(n, p.c[0], p.c[1], p.c[2], p.a * (1 - k * k)); this.kA.setXY(n, p.k, p.r); n++; }
    this.g.instanceCount = n; this.m.visible = n > 0; this.pA.needsUpdate = this.cA.needsUpdate = this.kA.needsUpdate = true;
  }
}
