// hoc.js: bằng lái và bài thi, năm bài tập trong cuốc, góc Ôn 3 phút, độ khó tự chỉnh
'use strict';

// ---------- Bằng lái ----------
// sao: tổng sao, cau: số câu đã thuộc (đúng nhiều lần, ở ít nhất hai ngày khác nhau)
const BANG = [{ n: 'Tập lái' }, { n: 'Bằng 1', sao: 15, cau: 30, mini: 3, map: 'dalat', de: 20, dau: 16 }, { n: 'Bằng 2', sao: 40, cau: 90, mini: 8, map: 'hoian', de: 20, dau: 16 }, { n: 'Bằng 3', sao: 80, cau: 200, mini: 15, map: 'hue', de: 20, dau: 16 }, { n: 'Bằng 4', sao: 140, cau: 350, mini: 25, map: 'cantho', de: 20, dau: 16 }, { n: 'Tốt nghiệp', sao: 220, cau: 550, mini: 40, de: 20, dau: 16 }];
const thuoc = id => { const q = Save.d.it[id]; return !!q && !!ITEMS[id] && q.l >= 3 && (q.d || 0) >= 2; };
const soThuoc = () => Object.keys(Save.d.it).filter(thuoc).length;
const khoaMap = k => (MAPS[k].bang || 0) > Save.d.bang;
// số ván mini game đã qua
const soQua = () => Object.values(Save.d.mini).reduce((s, m) => s + (m.qua || 0), 0);
// Ôn 3 phút: kho câu để ôn, rồi chọn câu yếu hoặc tới hạn nhất, không lặp trong bốn câu gần đây
const daiCau = i => i.dai ??= chuan(i.ex).length;
const nenOn = () => { const kho = Object.values(ITEMS).filter(i => i.g !== 'chuyen' && daiCau(i) > 2 && daiCau(i) < 12), gap = kho.filter(i => Save.d.it[i.id]); return gap.length >= 6 ? gap : [...gap, ...kho.filter(i => i.g === 'duong' && !gap.includes(i))]; };
const chonOn = (nen, ro, max) => { const L = nen.filter(i => !ro.slice(-4).includes(i.id) && daiCau(i) <= max); return (L.length ? L : nen).map(i => [i, weak(i.id) + Math.random() * .8]).sort((a, b) => b[1] - a[1])[0][0]; };
const duThi = () => { const b = BANG[Save.d.bang + 1]; return !!b && Save.d.stars >= b.sao && soThuoc() >= b.cau && soQua() >= (b.mini || 0); };

// ---------- Độ khó tự chỉnh: tay từ -3 (đang đuối) tới 3 (rất vững) ----------
const Hoc = {
  get tay() { return Save.d.set.tu ? Save.d.tay || 0 : 0; },
  cham(ok, clean = true) { if (Save.d.set.tu) Save.d.tay = clamp((Save.d.tay || 0) + (ok ? (clean ? .1 : 0) : -.45), -3, 3); },
  toc() { return 1 + this.tay * (this.tay > 0 ? .06 : .05); },
  bac(lv) { return clamp(lv + (this.tay >= 2 ? 1 : this.tay <= -2 ? -1 : 0), 1, 3); },
  sub(s) { return clamp(s - (this.tay >= 2 ? 1 : 0) + (this.tay <= -2 ? 1 : 0), 0, 2); },
  loi(t0) { const a = this.tay, d = a - t0; if (!Save.d.set.tu) return ''; if (a >= 2 && t0 < 2) return 'Bạn nghe tốt lên rõ. Cuốc tới khách nói nhanh hơn, câu dài hơn và bớt một nấc phụ đề.'; if (a <= -2 && t0 > -2) return 'Mấy câu vừa rồi hơi khó. Cuốc tới khách nói chậm hơn, câu ngắn hơn và thêm một nấc phụ đề.'; return d > .25 ? 'Cuốc tới khách sẽ nói nhanh hơn một chút.' : d < -.25 ? 'Cuốc tới khách sẽ nói chậm hơn một chút.' : ''; }
};

// ---------- Số đọc bằng tiếng Anh ----------
const S1 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], S10 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const soEn = n => n < 20 ? S1[n] : n < 100 ? S10[n / 10 | 0] + (n % 10 ? '-' + S1[n % 10] : '') : S1[n / 100 | 0] + ' hundred' + (n % 100 ? ' and ' + soEn(n % 100) : '');
for (let i = 3; i < 10; i++) { item('so', 'so.1' + i, soEn(10 + i), String(10 + i), `My house number is ${soEn(10 + i)}.`, `Số nhà tôi là ${10 + i}.`); item('so', `so.${i}0`, soEn(i * 10), i + '0', `It costs ${soEn(i * 10)} thousand dong.`, `Giá ${i}0 nghìn đồng.`); }

// ---------- Món ăn, tả người, năm bài tập ----------
const MON = { noodle: ['bowl of noodles', 'bowls of noodles', 'tô mì'], soup: ['bowl of soup', 'bowls of soup', 'tô canh'], rice: ['box of rice', 'boxes of rice', 'hộp cơm'], bread: ['sandwich', 'sandwiches', 'ổ bánh mì'], roll: ['spring roll', 'spring rolls', 'cuốn chả giò'], coffee: ['iced coffee', 'iced coffees', 'ly cà phê đá'], tea: ['iced tea', 'iced teas', 'ly trà đá'], juice: ['orange juice', 'orange juices', 'ly nước cam'] };
for (const k in MON) item('mon', 'mon.' + k, MON[k][0], MON[k][2].replace(/^(tô|hộp|ổ|cuốn|ly) /, '$1 '), `I'd like two ${MON[k][1]}, please.`, `Cho tôi hai ${MON[k][2]}.`);
item('nguoi', 'ng.wear', "I'm wearing...", 'tôi đang mặc...', "I'm wearing yellow clothes.", 'Tôi đang mặc đồ vàng.'); item('nguoi', 'ng.hair', 'I have... hair', 'tôi có mái tóc...', 'I have blonde hair.', 'Tôi có mái tóc vàng.'); item('nguoi', 'ng.carry', 'I have... with me', 'tôi có mang...', 'I have a big backpack with me.', 'Tôi có mang ba lô to.');
item('nguoi', 'bt.hai', 'first..., then...', 'trước tiên..., rồi...', 'Stop at the bank first, then take me to the museum.', 'Ghé ngân hàng trước, rồi chở tôi tới bảo tàng.'); item('nguoi', 'bt.doi', 'Actually, ... instead', 'thật ra, đổi thành...', 'Actually, take me to the market instead.', 'Thật ra, chở tôi tới chợ thay vào đó nhé.');
item('nguoi', 'bt.tien', 'Can I have the change?', 'thối tiền lại cho tôi được không?', 'Here is fifty thousand. Can I have the change, please?', 'Đây là 50 nghìn. Thối lại cho tôi nhé?');

// mỗi khách: ba dấu hiệu (áo, tóc, đồ mang theo); mỗi người giống khách sai đúng một dấu hiệu
const NHAN = {
  emma: [["I'm wearing yellow clothes", 'Tôi mặc đồ vàng', { top: '#2f7fd0', dress: '#2f7fd0' }, { top: '#e8483a', dress: '#e8483a' }], ['I have blonde hair', 'tóc vàng', { hair: '#241a20' }], ['I have a green backpack with me', 'mang ba lô xanh lá', { extra: null }]],
  brown: [["I'm wearing a brown jacket", 'Tôi mặc áo khoác nâu', { top: '#2f7fd0' }, { top: '#4f9a4a' }], ['I have white hair', 'tóc bạc trắng', { hair: '#241a20' }], ["I'm wearing a red bow tie", 'đeo nơ đỏ', { extra: null }]],
  kenji: [["I'm wearing a dark blue suit", 'Tôi mặc vest xanh đậm', { top: '#d9c49a', pant: '#c9b48a' }, { top: '#a8434a', pant: '#8a343c' }], ['I have black hair', 'tóc đen', { hair: '#e8b84a' }], ["I'm wearing a red tie", 'đeo cà vạt đỏ', { extra: null }]],
  sofia: [["I'm wearing green clothes", 'Tôi mặc đồ xanh lá', { top: '#ff8a2e', pant: '#ff8a2e' }, { top: '#b05ad0', pant: '#b05ad0' }], ['I have curly brown hair', 'tóc xoăn nâu', { hairFn(k, h) { cap(k, '#f0d060', 1.05); } }], ["I'm wearing a yellow belt", 'đeo thắt lưng vàng', { extra: null }]],
  jack: [["I'm wearing a white T-shirt", 'Tôi mặc áo thun trắng', { top: '#2f7fd0' }, { top: '#e8483a' }], ['I have a red beard', 'râu đỏ', { face: { brow: 1.4, nose: 1.15, wide: 1.04, iris: '#3f7f5a' } }], ['I have a big orange backpack with me', 'mang ba lô cam to', { extra: null }]],
  priya: [["I'm wearing purple clothes", 'Tôi mặc đồ tím', { top: '#f2b21b', dress: '#f2b21b' }, { top: '#2f9c8f', dress: '#2f9c8f' }], ['I have long black hair', 'tóc đen dài', { hairFn(k, h) { cap(k, h, 1.03); } }], ['I have a red handbag with me', 'mang túi xách đỏ', { extra: null }]],
  olu: [["I'm wearing an orange tracksuit", 'Tôi mặc đồ thể thao màu cam', { top: '#2f7fd0', pant: '#2f7fd0' }, { top: '#3f9a4a', pant: '#3f9a4a' }], ['I have a black beard', 'râu đen', { face: { brow: 1.35, nose: 1.2, wide: 1.03, iris: '#2b1722' } }], ['I have a football with me', 'mang theo trái bóng', { extra: null }]],
  marie: [["I'm wearing a red coat", 'Tôi mặc áo khoác đỏ', { top: '#2f7fd0' }, { top: '#d9a13a' }], ['I have short gray hair', 'tóc xám ngắn', { hair: '#5a2f1c', face: { lash: 1, lip: '#c01f35', brow: .9, iris: '#4f7f8a' } }], ['I have a big camera with me', 'mang máy ảnh to', { extra: null }]]
};

const KIEU_CUOC = { tu: 'Tự chọn', goi: 'Gọi điện đặt xe', giao: 'Giao đồ ăn', hai: 'Hai điểm dừng', doi: 'Khách đổi ý', tien: 'Thối tiền' };
const MO_KIEU = { tu: 'Game tự chọn bài bạn còn yếu.', goi: 'Nghe khách tả mình, dừng trước đúng người.', giao: 'Nghe khách đặt món, lấy đúng túi, giao đúng số nhà.', hai: 'Ghé một nơi trước, rồi mới tới nơi cuối.', doi: 'Đang chạy thì khách đổi nơi đến.', tien: 'Tới nơi, nghe khách đưa bao nhiêu rồi thối lại.' };
const tron = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const reDo = (P, i) => i > 0 && i < P.length - 1 && Road.turn(P[i - 1], P[i], P[i + 1]) !== 'straight';
const viHoa = s => s[0].toUpperCase() + s.slice(1);

Object.assign(Game.prototype, {
  chonKieu() { const s = Save.d.set.kieu; if (s && s !== 'tu') return s; if (!Save.d.rides) return 'thuong'; const B = Save.d.bt, L = ['goi', 'giao', 'hai', 'doi', 'tien'].filter(k => k !== this.kc), w = L.map(k => [k, (B[k]?.n || 0) - (B[k]?.sai || 0) * 1.5 + Math.random() * 2]); w.sort((a, b) => a[1] - b[1]); return this.kc = Math.random() < .15 ? 'thuong' : w[0][0]; },
  // nơi đến kế tiếp tính từ cạnh a->b: đường vừa phải, có ít nhất một ngã rẽ
  noiKe(a, b, tru, only) { let best = null, bs = 1e9; for (const l of only ? [only] : tron(Object.values(LM))) { if (tru.includes(l)) continue; for (const f of l.f) { const P = pathTo(a, b, f); if (!P || P.length < 3) continue; let t = 0; for (let i = 1; i < P.length - 1; i++) if (reDo(P, i)) t++; const s = Math.abs(P.length - 5.5) + (t ? 0 : 6) + Math.max(0, t - 3) * 2 + (only ? 0 : Math.random() * 1.5); if (s < bs) { bs = s; best = { P, f, lm: l }; } } } return best; },
  ghiBt(k, ok) { const B = Save.d.bt, q = B[k] || (B[k] = { n: 0, sai: 0 }); q.n++; q.sai = ok ? Math.max(0, q.sai - 1) : q.sai + 1; Hoc.cham(ok); },
  // hỏi khi xe đang đứng yên; q.sau chạy tiếp câu chuyện
  hoi(q) { this.talk(q); this.state = 'hoi'; this.ride.task.t = 60; this.ride.task.hoi = 1; },

  // ----- 1. Gọi điện đặt xe: nghe tả rồi dừng đúng người -----
  goiDien() {
    const R = this.ride, b = this.bike, C = NHAN[R.id], lv = Hoc.bac(R.lv), use = lv === 1 ? [pick([0, 1])] : lv === 2 ? tron([0, 1, 2]).slice(0, 2).sort() : [0, 1, 2]; if (R.lv === 1 && !use.includes(0)) use.unshift(0);
    const gia = []; for (const u of use) gia.push(...C[u].slice(2)); let i = 0; while (gia.length < 3) { const n = { ...C[0][2 + i % 2], ...(use.includes(1) || i > 1 ? C[1][2] : {}) }; gia.push(n); i++; } const spec = tron([{ that: 1 }, ...tron(gia).slice(0, 3)]);
    b.seat(null); b.put(R.nodes[0], R.nodes[1], 5, 3.6); this.nguoi = spec.map((o, i) => { const s = 15.5 + i * 11, p = this.tr.pt(R.nodes[0], R.nodes[1], s, RW + .65), P = new Person({ ...PAX[R.id], ...o }, 'stand', this.mats, false); P.g.position.set(p[0], Road.h(p[0], p[1]) + .18, p[1]); P.s = s; P.that = !!o.that; P.y0 = p[2] - 2.1; P.g.rotation.y = P.y0; { const m = new Kit(); m.cyl(0, 0, 0, .03, .27, .42, '#ffcf2e', { seg: 4, g: 2.2 }); P.dau = m.build(this.mats, false); P.dau.position.y = 2.15; P.dau.userData.noRefl = 1; P.g.add(P.dau); } this.gfx.root.add(P.g); this.tr.w = this.tr.w.filter(w => Math.hypot(w.x - p[0], w.z - p[1]) > 2); return P; });
    const en = use.map(u => C[u][0]), vi = use.map(u => C[u][1]); let E = en.join(', and ').replace(/, and (?=.*, and )/, ', '); const V = vi.join(', ').replace(/^./, c => c.toUpperCase());
    this.state = 'tim'; this.view = 'play'; this.cut = 1; UI.hud(true); $('#toi').textContent = 'Đang chờ bên phải đường'; UI.viec('Dừng trước đúng người gọi xe'); this.say({ en: `Hello, it's ${PX[R.id].name}. ${E}.`, vi: `Alô, ${PX[R.id].name} đây. ${V}.`, items: [...use.map(u => ['ng.wear', 'ng.hair', 'ng.carry'][u])] });
    R.timE = this.line.e; R.timT = 0; R.lan = 0;
  },
  timStep(dt) {
    const R = this.ride, b = this.bike, s = this.sOn(R.nodes[0], R.nodes[1]); let g = null, gd = 4.2; for (const p of this.nguoi) { const d = Math.abs(p.s - s - .6); if (!p.bo && d < gd) { gd = d; g = p; } p.dau.position.y = 2.15 + Math.sin(this.t * 3.2 + p.s) * .09; p.dau.visible = !p.bo; }
    UI.zone(g && b.v < 4 ? clamp(R.timT / .7, .05, 1) : 0); if (g && b.v < .6) { if ((R.timT += dt) > .7) { R.timT = 0; UI.zone(0); if (g.that) { g.nod = 1; g.wave = 1.6; this.timXong(R.lan === 0); } else { g.bo = 1; R.lan++; this.mood(-6); Au.p('no'); if (R.timE) R.timE.ok = false; const r = { en: "Sorry, that wasn't me.", vi: 'Xin lỗi, không phải tôi gọi.' }; UI.toast(r.en, r.vi, 'bad', 'Nghe lại lời tả rồi tìm người khác'); g.talk = 1.4; g.look = 0; this.sleep(.7).then(() => { if (this.state === 'tim') Voice.say(this.line.en, R.id, true); }); } } } else R.timT = 0;
    if (s > 55 || Math.abs(this.sOn(R.nodes[0], R.nodes[1]) - s) > 1) { this.state = 'cho'; this.mood(-3); UI.wipe(() => { if (this.ride !== R) return; b.put(R.nodes[0], R.nodes[1], 5, 3.6); this.cut = 1; this.state = 'tim'; UI.toast('Hey! Over here!', 'Này! Tôi ở đây mà!', 'bad', 'Bạn chạy lố rồi, vòng lại từ đầu phố'); Voice.say(this.line.en, R.id, true); }); }
  },
  timXong(ok) { const R = this.ride; this.state = 'cho'; if (R.timE) R.timE.ok = ok; for (const i of R.timE?.items || []) learn(i, ok, !(R.timE.help > 1)); this.ghiBt('goi', ok); this.mood(ok ? 9 : 2); if (ok) R.good++; Au.p('good'); UI.toast("That's me!", 'Đúng tôi rồi!', 'good'); UI.viec(null); Voice.say("That's me! Thanks for finding me.", R.id); this.sleep(1.9).then(() => { if (this.ride === R && this.state === 'cho') { this.xoaNguoi(true); this.bike.put(R.nodes[0], R.nodes[1], 17, 3.6); this.setGuest(R.id); this.view = 'meet'; this.cut = 1; this.state = 'meet'; UI.hudKeys(false); this.meet(++this.mt || (this.mt = 1)); } }); },
  xoaNguoi() { this.moi?.(null); this.nguoi?.forEach(p => p.dispose()); this.nguoi = null; },

  // ----- 2. Giao đồ ăn: đúng túi, đúng nơi, đúng số nhà -----
  giaoDat() {
    const R = this.ride, lv = Hoc.bac(R.lv), K = tron(Object.keys(MON)).slice(0, lv === 1 ? 1 : lv === 2 ? 2 : 3).map(k => [k, 1 + Math.random() * 5 | 0]), E = (k, n) => n === 1 ? (/^[aeiou]/.test(MON[k][0]) ? 'an ' : 'a ') + MON[k][0] : S1[n] + ' ' + MON[k][1], V = (k, n) => n + ' ' + MON[k][2], noi = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    const key = L => L.map(x => x.join()).sort().join('|'), sai = []; let q = 0; while (sai.length < 2 && q++ < 60) { const L = K.map(x => [...x]), i = Math.random() * L.length | 0; if (q % 2) L[i][1] = clamp(L[i][1] + pick([-2, -1, 1, 2]), 1, 6); else L[i][0] = pick(Object.keys(MON).filter(k => !L.some(x => x[0] === k))); if (key(L) !== key(K) && !sai.some(x => key(x) === key(L))) sai.push(L); }
    const l = R.dest.lm, opt = L => [L.map(x => V(...x)).join(', '), noi(L.map(x => E(...x)))]; this.bike.seat(null); this.bike.thung(true); UI.hud(true); $('#toi').textContent = 'Gọi đặt đồ ăn';
    this.hoi({ id: 'giao', its: K.map(x => 'mon.' + x[0]), q: [`Hi, this is ${PX[R.id].name}. I'd like ${noi(K.map(x => E(...x)))}, please.`, `Chào bạn, ${PX[R.id].name} đây. Cho tôi ${K.map(x => V(...x)).join(', ')}.`], a: [opt(K), ...sai.map(opt)], r: [`Great! Bring it to the ${l.en}, please.`, `Tuyệt! Mang tới ${l.vi} giúp tôi nhé.`], sai: [`No, I said ${noi(K.map(x => E(...x)))}. Bring it to the ${l.en}, please.`, `Không, tôi nói ${K.map(x => V(...x)).join(', ')}. Mang tới ${l.vi} giúp tôi.`], why: `Khách gọi ${K.map(x => V(...x)).join(', ')}. Bạn lấy lại đúng túi rồi, giờ giao tới ${l.vi}.`, vn: 1, sau: ok => { R.giao.tui = ok; this.vaoCuoc(); } });
  },
  soNha() { const R = this.ride, t = 3 + Math.random() * 7 | 0, d = Math.random() < .5, n = d ? 10 + t : t * 10, m = d ? t * 10 : 10 + t, k = 10 + (t === 9 ? 3 : t + 1); this.hoi({ id: 'so', its: ['so.' + n], q: [`You're here! I'm at number ${soEn(n)}.`, `Bạn tới rồi! Tôi ở số ${n}.`], a: [['Số ' + n, soEn(n)], ['Số ' + m, soEn(m)], ['Số ' + k, soEn(k)]], r: ['Yes, that is my door! Thank you.', 'Đúng cửa nhà tôi rồi! Cảm ơn bạn.'], sai: [`No, not that door. Number ${soEn(n)}.`, `Không phải cửa đó. Số ${n}.`], why: `Khách nói ${soEn(n)}, tức là số ${n}. Đuôi "-teen" kéo dài và nhấn cuối, đuôi "-ty" ngắn và nhấn đầu.`, vn: 1, sau: ok => { R.giao.xong = 1; this.ghiBt('giao', ok && R.giao.tui); this.bike.thung(false); this.arrive(); } }); },
  vaoCuoc() { const R = this.ride; UI.choices(null); this.look = 0; this.view = 'play'; this.cut = 1; this.state = 'ride'; R.taskAt = this.t + 5; UI.hud(true); $('#toi').textContent = 'To the ' + R.dest.lm.en; this.newLine(); },

  // ----- 3. Hai điểm dừng -----
  chang2() {
    const R = this.ride, n = R.next, khac = tron(Object.values(LM).filter(l => l !== n.lm && l !== R.dest.lm)).slice(0, 1); this.mood(4); Au.p('win'); this.hoi({ id: 'hai', its: ['bt.hai', 'lm.' + n.lm.id], q: ["OK, I'm done here. Do you remember where we are going next?", 'Xong rồi. Bạn nhớ mình đi đâu tiếp không?'], a: [[`To the ${n.lm.en}.`, `Tới ${n.lm.vi}.`], ...[R.dest.lm, ...khac].map(l => [`To the ${l.en}.`, `Tới ${l.vi}.`])], r: ["That's right! Let's go.", 'Đúng rồi! Đi thôi.'], sai: [`No, to the ${n.lm.en}, please.`, `Không, tới ${n.lm.vi} giúp tôi.`], why: `Lúc lên xe khách dặn: ghé ${R.dest.lm.vi} trước, rồi tới ${n.lm.vi}.`, sau: ok => { this.ghiBt('hai', ok); R.next = null; this.doiNoi(n.lm); } });
  },
  doiNoi(l) { const R = this.ride, e = [R.nodes[R.k], R.nodes[R.k + 1]], c = this.noiKe(e[0], e[1], [], l); if (c) { R.dest = { f: c.f, kind: 'at', lm: l }; R.nodes = c.P; R.k = R.gk = 0; } R.passed = false; R.revAt = null; R.wait = 0; R.g = null; R.pend = null; R.task = null; this.vaoCuoc(); },

  // ----- 4. Khách đổi ý -----
  qDoi() { const R = this.ride, c = this.noiKe(R.nodes[R.k], R.nodes[R.k + 1], [R.dest.lm]); if (!c) return null; const l = c.lm, cu = R.dest.lm, kh = pick(Object.values(LM).filter(x => x !== l && x !== cu)), w = pick([[`Actually, I changed my mind. Take me to the ${l.en} instead.`, `Thật ra tôi đổi ý rồi. Chở tôi tới ${l.vi} nhé.`], [`Oh, wait! Forget the ${cu.en}. Let's go to the ${l.en}.`, `Ôi khoan! Khỏi tới ${cu.vi}. Mình đi ${l.vi} đi.`]]); return { id: 'doi', its: ['bt.doi', 'lm.' + l.id], q: w, a: [[`OK, to the ${l.en}.`, `Được, tới ${l.vi}.`], [`OK, to the ${cu.en}.`, `Được, tới ${cu.vi}.`], [`OK, to the ${kh.en}.`, `Được, tới ${kh.vi}.`]], r: ['Yes! Thanks for understanding.', 'Đúng rồi! Cảm ơn bạn đã thông cảm.'], sai: [`No, no. The ${l.en}, please.`, `Không không. Tới ${l.vi} giúp tôi.`], why: `"Actually... instead" báo khách đổi ý. Nơi mới là ${l.vi}, không phải ${cu.vi}.`, sau: ok => { this.ghiBt('doi', ok); R.dT = 1; this.doiNoi(l); } }; },

  // ----- 5. Trả tiền thối -----
  traTien() {
    const R = this.ride, lv = Hoc.bac(R.lv), g = R.fare, dua = g < 50 ? 50 : g < 100 ? 100 : 200, giu = lv === 3 && dua - g > 5 ? 5 : 0, thoi = dua - g - giu; if (thoi <= 0) return this.arrive(); this.state = 'tien'; this.view = 'talk'; this.cut = 1; this.talkSide = 1; this.look = -.75; R.tien = { thoi, tong: 0, lan: 0, giu, L: [] };
    this.say({ en: `It's ${soEn(g)} thousand, right? Here is ${soEn(dua)} thousand.${giu ? ' Keep five thousand for yourself.' : ''} Can I have the change, please?`, vi: `${g} nghìn đúng không? Đây là ${dua} nghìn.${giu ? ' Bạn giữ lại 5 nghìn nhé.' : ''} Thối lại giúp tôi.`, items: ['bt.tien'] }); R.tien.e = this.line.e; R.tien.so = [g, dua].filter(n => ITEMS['so.' + n]).map(n => 'so.' + n); UI.viec(null); UI.tien();
  },
  tienBam(v) { const T = this.ride?.tien; if (this.state !== 'tien' || !T || T.xong) return; if (v === 'xoa') { T.L.pop(); Au.p('ui'); } else if (v !== 'dua') { if (T.L.length < 8) { T.L.push(+v); Au.p('coin'); } } T.tong = T.L.reduce((a, b) => a + b, 0); if (v !== 'dua') return UI.tien();
    if (!T.L.length) return; const R = this.ride, ok = T.tong === T.thoi; if (!ok && !T.lan) { T.lan = 1; T.L = []; T.tong = 0; this.mood(-3); Au.p('no'); if (T.e) T.e.help = 1; UI.tien('Chưa đúng. Nghe lại chậm hơn nhé.'); return Voice.say(this.line.en, R.id, true); }
    T.xong = 1; if (T.e) T.e.ok = ok; for (const i of ['bt.tien', ...T.so]) learn(i, ok, !T.lan); this.ghiBt('tien', ok && !T.lan); this.mood(ok ? 8 : -5); if (ok) R.good++; Au.p(ok ? 'coin' : 'no'); UI.tien(ok ? `Đúng, thối ${T.thoi} nghìn.` : `Phải thối ${T.thoi} nghìn: ${this.line.vi}`, ok); const r = ok ? ['Perfect, thank you!', 'Chuẩn, cảm ơn bạn!'] : ['Hmm, let me count. Here, this is right.', 'Ừm, để tôi đếm. Đây, vậy mới đúng.']; Voice.say(r[0], R.id); this.sleep(ok ? 1.8 : 4).then(() => { if (this.ride === R && this.state === 'tien') { UI.choices(null); this.look = 0; this.arrive(); } }); },

  // bước chung khi tới nơi: còn bài thì làm nốt rồi mới tính tiền
  conBai() { const R = this.ride; this.finishItems(true); if (R.next) { this.chang2(); return true; } if (R.giao && !R.giao.xong) { this.soNha(); return true; } if (R.tra) { R.tra = 0; this.traTien(); return this.state === 'tien'; } return false; },
  botHoc(dt) { // máy tự chơi, dùng để kiểm tra
    const R = this.ride; if (this.state === 'hoi') { const K = R.task; if (!K.done && K.t < 57) this.answer(K.o.findIndex(o => o.ok)); } else if (this.state === 'tien') { const T = R.tien; if (!T.xong && (T.cho = (T.cho || 0) + dt) > .4) { T.cho = 0; const c = T.thoi - T.tong; this.tienBam(c <= 0 ? 'dua' : [50, 20, 10, 5].find(v => v <= c)); } }
  },
  botTim() { const p = this.nguoi.find(p => p.that), s = this.sOn(this.ride.nodes[0], this.ride.nodes[1]), q = this.autopilot(s > p.s - 11 ? 3.5 : 8); if (s > p.s - 2.6) { q.gas = 0; q.brake = 1; } return q; }
});

// hộp giao hàng sau yên
Bike.prototype.thung = function (on) { if (!on) { if (this.hopg) { this.body.remove(this.hopg); this.hopg.traverse(o => o.geometry?.dispose()); this.hopg = null; } return; } if (this.hopg) return; const k = new Kit(); k.box(0, .8, -.62, .62, .58, .6, '#0f8f7f'); k.box(0, 1.38, -.62, .67, .08, .65, '#ffd24a'); k.box(0, .95, -.935, .4, .28, .02, '#fff4d8'); k.torus(0, 1.09, -.95, .08, .025, '#e23b2e'); k.box(0, .93, -.62, .635, .05, .615, '#fff4d8'); this.hopg = k.build(this.G.mats); this.body.add(this.hopg); };

// ---------- So câu gõ với câu gốc ----------
const RUT = { "i'm": 'i am', "it's": 'it is', "don't": 'do not', "can't": 'cannot', "you're": 'you are', "we've": 'we have', "what's": 'what is', "let's": 'let us', "i'd": 'i would', "isn't": 'is not', "that's": 'that is', "you'll": 'you will', "doesn't": 'does not', "i'll": 'i will', "i've": 'i have', "we're": 'we are', "they're": 'they are', "here's": 'here is', "there's": 'there is', "where's": 'where is', "didn't": 'did not', "won't": 'will not' };
for (const w of Object.keys(RUT)) if (w !== "i'll") RUT[w.replace("'", '')] = RUT[w]; // quên dấu nháy vẫn tính
const chuan = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).map(w => RUT[w] || w.replace(/'/g, '')).join(' ').replace(/\bcan not\b/g, 'cannot').split(' ').filter(Boolean);
function lech(a, b) { const D = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) D[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return D[a.length][b.length]; }
// đúng khi đủ từ, đúng thứ tự; cho phép sai một chữ cái ở mỗi từ dài
const giong = (g, d) => { const a = chuan(g), b = chuan(d); return a.length === b.length && a.every((w, i) => w === b[i] || (b[i].length > 4 && lech(w, b[i]) < 2 && !/^(left|right|first|third|before|after)$/.test(b[i]))); };

// ---------- Màn hình ----------
const HOCUI = {
  viec(t) { const e = $('#viec'); e.hidden = !t; e.classList.toggle('chu', !!t); $('#viec span').textContent = t || 'Làm theo lời khách'; },
  tien(msg, ok) { const T = G.ride.tien, e = $('#cho'); e.hidden = false; $('#hud').classList.add('noi'); e.innerHTML = `<p class="ttien">${msg || 'Khách trả tiền. Thối lại bao nhiêu?'}</p><div class="xap">${T.L.map(v => `<i class="to${v}">${v}.000</i>`).join('') || '<span>Bấm vào tờ tiền để thối</span>'}</div><p class="tong">Đang thối <b>${tien(T.tong)}</b></p>${T.xong ? '' : `<div class="cactien">${[5, 10, 20, 50].map((v, i) => `<button data-m="${v}" class="to${v}"><kbd>${i + 1}</kbd><span>${v}.000đ</span></button>`).join('')}</div><div class="cactien hai"><button data-m="xoa"><span>Bớt tờ cuối</span></button><button data-m="dua" class="dua" ${T.L.length ? '' : 'disabled'}><span>Đưa tiền</span></button></div>`}`; e.classList.toggle('xanh', !!ok); },

  // bảng bằng lái
  bang() {
    G.view = 'menu'; const d = Save.d, gd = BANG[d.bang + 1] ? giaiDoan() : 6, b = BANG[d.bang + 1], c = soThuoc(), cho = b && d.thiAt === d.rides, vach = (n, m, t) => `<div class="vach"><span>${t}</span><div><i style="transform:scaleX(${clamp(n / m, 0, 1)})"></i></div><b>${Math.min(n, m)}/${m}</b></div>`;
    this.show('blai', `<div class="bang rong"><h1>Lộ trình</h1><div class="lotrinh">${GD.slice(1).map(x => `<div class="gdoan ${x.n < gd ? 'co' : x.n === gd ? 'ke' : ''}"><small>Giai đoạn ${x.n}</small><b>${x.ten}</b><em>mục tiêu ~${x.band}</em><span>${x.hoc}</span><span><b>${x.map.join(', ')}</b></span><u>${x.n < gd ? 'đã qua' : x.n === gd ? 'đang học' : BANG[x.n - 1] ? 'cần ' + BANG[x.n - 1].n : 'sắp có'}</u></div>`).join('')}</div>
${b ? `<h2>${b.map ? `Để lấy ${b.n}, mở ${MAPS[b.map].vi}` : 'Để thi tốt nghiệp'}</h2>${vach(d.stars, b.sao, 'Sao từ khách')}${vach(c, b.cau, 'Câu đã thuộc')}${b.mini ? vach(soQua(), b.mini, 'Mini game đã qua') : ''}<p class="nho">Một câu tính là đã thuộc khi bạn đúng ít nhất 3 lần, trong 2 ngày khác nhau. Đủ hết thì được thi ${b.de || 10} câu, đúng ${b.dau || 8} là đậu.</p>` : `<p><b>Bạn đã tốt nghiệp.</b> Mọi cung đều đã mở, cứ học tiếp từ mới, thi thử và viết bài nhé.</p>`}<p class="nho">Mức ghi trên đây là mục tiêu của nội dung, không phải điểm thi IELTS.</p>
<div class="hang"><button class="nut phu" data-a="ve" ${duThi() && !cho ? '' : 'data-auto'}>Quay lại</button>${b ? `<button class="nut" data-a="thi" ${duThi() && !cho ? 'data-auto' : 'disabled'}>${!duThi() ? 'Chưa đủ để thi' : cho ? 'Chạy một cuốc rồi thi lại' : b.map ? 'Thi lấy ' + b.n : 'Thi tốt nghiệp'}</button>` : '<button class="nut" data-a="tn">Xem bằng tốt nghiệp</button>'}</div></div>`, { dim: 1, back: () => this.menu(), act: a => a === 'thi' ? this.thi() : a === 'tn' ? this.totNghiep() : this.menu() });
  },
  // bài thi: 10 hoặc 20 câu nghe, mỗi câu được nghe hai lần
  // đọc cả bài nghe từng câu, dừng khi có giọng khác chen vào hoặc sang câu khác
  async docBai(b, q) { for (const c of b.cau) { const doc = Voice.say(c[0], c[2] || 'brown'), id = Voice.cur; await doc; if (Voice.cur !== id || this.cauThi !== q || this.sc?.id !== 'quiz') return; } },
  thi() {
    const hang = Save.d.bang + 1, Q = deThi(hang), so = Q.length, can = BANG[hang].dau || 8; let n = 0, right = 0; const sai = [];
    const ask = () => {
      if (n >= Q.length) {
        const dau = right >= can, b = BANG[hang]; if (dau) { Save.d.bang = hang; Save.d.thiAt = -1; } else Save.d.thiAt = Save.d.rides; Save.put(); Au.p(dau ? 'win' : 'no'); if (dau && !b.map) return this.totNghiep();
        return this.show('quiz', `<div class="bang rong on5">${dau ? `<div class="capbang"><img src="${G.faces.me}" alt=""><div><small>Giấy phép chạy xe ôm English</small><b>${b.n}</b><span>Đúng ${right}/${so} câu. Mở cung ${MAPS[b.map].vi}.</span></div></div>` : `<h1>Đúng ${right}/${so}, chưa đậu</h1><p>Cần đúng ${can} câu. Chạy thêm một cuốc rồi thi lại nhé.</p>`}<div class="muc">${sai.map((x, i) => `<div class="dong cau sai"><button class="nghe" data-a="n:${i}" aria-label="Nghe lại">${LOA}</button><div><b lang="en">${esc(x.hoi || x.en)}</b><span>Đáp án: ${esc(x.a[0])}</span></div><em>cần ôn</em></div>`).join('')}</div><div class="hang"><button class="nut phu" data-a="ve">Về menu</button>${dau ? `<button class="nut" data-a="di" data-auto>Chạy ${MAPS[b.map].vi}</button>` : ''}</div></div>`, { dim: 1, back: () => this.menu(), act: a => { if (a.startsWith('n:')) { { const x = sai[+a.slice(2)]; Voice.say(x.hoi || x.en, 'emma'); }; return true; } if (a === 'di') { this.mp = b.map; return this.cung('pick'); } this.menu(); } });
      }
      const q = this.cauThi = Q[n], o = tron(q.a.map((t, i) => ({ t, ok: !i }))); if (q.a.includes(TFNG.NG)) o.sort((x, y) => Object.values(TFNG).indexOf(x.t) - Object.values(TFNG).indexOf(y.t)); let ok = null, con = q.lan || 2; const bai = q.bai, doc = bai?.loai === 'doc', say = () => { if (con < 1 && ok === null) return true; con--; bai ? this.docBai(bai, q) : Voice.say(q.en, q.who || 'brown'); const b = $('.nghelon b'); if (b && ok === null) b.textContent = con > 0 ? 'Nghe thêm lần nữa' : 'Hết lượt nghe'; return true; };
      this.show('quiz', `<div class="bang rong on5"><h1>Câu ${n + 1}/${so}: ${q.h}</h1>${doc ? `<div class="baidoc" lang="en" tabindex="0" role="region" aria-label="Bài đọc">${esc(q.en)}</div>` : `<button class="nghelon" data-a="nghe">${LOA}<b>${bai ? `Nghe bài (${con} lượt)` : 'Nghe'}</b></button><p class="cauen ${bai ? 'baidoc' : ''}" lang="en" ${Voice.mode === 'text' ? '' : 'hidden'}>${esc(q.en)}</p>`}${bai ? `<p class="hoibai" lang="en"><b>${esc(q.hoi)}</b></p>` : ''}<div class="chon3">${o.map((x, i) => `<button data-a="c:${i}" ${i ? '' : 'data-auto'}>${esc(x.t)}</button>`).join('')}</div><div class="hang"><button class="nut phu" data-a="bo">Bỏ thi</button><button class="nut" data-a="tiep" disabled>Câu tiếp</button></div></div>`, { dim: 1, back: () => this.bang(), act: a => { if (a === 'nghe') return say(); if (bai) Voice.stop(); if (a === 'bo') return this.bang(); if (a === 'tiep') { n++; return ask(); } if (ok !== null) return true; const i = +a.slice(2); ok = o[i].ok; if (ok) right++; else sai.push(q); Au.p(ok ? 'good' : 'no'); for (const x of q.its || []) learn(x, ok, true); $$('.chon3 button').forEach((b, j) => b.classList.add(o[j].ok ? 'dung' : j === i ? 'sai' : 'mo')); const c = $('.cauen'); if (c && !(bai && Q[n + 1]?.bai === bai)) c.hidden = false; /* còn câu nữa trên bài này thì chưa cho xem lời */ const t = $('[data-a="tiep"]'); t.disabled = false; t.focus(); return true; } }); if (!bai) say();
    }; ask();
  },

  // ---------- Ôn 3 phút: gõ lại câu nghe được, ghép câu, điền từ ----------
  on3() {
    G.view = 'menu'; const het = performance.now() + 180000, ro = [], tk = { n: 0, dung: 0 }, sai = new Map(); let kieu = 0, tm = 0;
    const nen = nenOn(), chon = max => { const i = chonOn(nen, ro, max); ro.push(i.id); return i; };
    const dong = () => { clearInterval(tm); Voice.stop(); Save.put(); };
    const xong = () => { dong(); if (tk.n >= 5) Ngay.ghi('on'); Au.p(tk.dung > tk.n * .7 ? 'win' : 'good'); const S = [...sai.values()]; this.show('quiz', `<div class="bang rong on5"><h1>Đúng ${tk.dung}/${tk.n} câu</h1><p>${!tk.n ? 'Chưa kịp làm câu nào. Lần sau thử lại nhé.' : S.length ? 'Các câu dưới đây sẽ gặp lại thường hơn, cả lúc ôn lẫn lúc chạy cuốc.' : 'Không sai câu nào. Mai ôn lại để tính là đã thuộc.'}</p>${tk.n && tk.n < 5 ? '<p class="nho">Làm từ 5 câu trở lên thì tính vào mục tiêu hôm nay.</p>' : ''}${Ngay.tin()}<div class="muc">${S.map((x, i) => `<div class="dong cau sai"><button class="nghe" data-a="n:${i}" aria-label="Nghe lại">${LOA}</button><div><b lang="en">${esc(x.ex)}</b><span>${esc(x.exv)}</span></div><em>cần ôn</em></div>`).join('')}</div><div class="hang"><button class="nut phu" data-a="ve">Về menu</button><button class="nut" data-a="nua" data-auto>Ôn 3 phút nữa</button></div></div>`, { dim: 1, back: () => this.menu(), act: a => { if (a.startsWith('n:')) { Voice.say(S[+a.slice(2)].ex, 'emma'); return true; } a === 'nua' ? this.on3() : this.menu(); } }); };
    const ask = () => {
      if (performance.now() >= het) return xong(); const loai = ['dien', 'ghep', 'go'][kieu++ % 3], it = chon(loai === 'go' ? 8 : 11), W0 = it.ex.replace(/[.,!?]/g, '').split(/\s+/); let ok = null, cau = [], xao = [], de = '', tu = 0, dap = [];
      if (loai === 'ghep') xao = tron(W0.map((w, i) => ({ w, i })));
      if (loai === 'dien') { const C = W0.map((w, i) => [w, i]).filter(([w, i]) => i && w.length > 2 && !/^(the|and|for|you|are|please|this)$/i.test(w)); tu = (pick(C) || [0, 0])[1]; const goc = W0[tu]; const g = [['left', 'right'], ['first', 'second', 'third'], ['before', 'after', 'past'], ['bank', 'school', 'market', 'hotel'], ['Turn', 'Take', 'Stop', 'Keep'], ['here', 'there', 'over'], ['thirteen', 'thirty', 'fifteen', 'fifty', 'eighteen', 'eighty']].find(x => x.includes(goc)) || []; const khac = tron([...new Set([...g, ...nen.flatMap(i => i.ex.replace(/[.,!?]/g, '').split(/\s+/)).filter(w => w.length > 2)])].filter(w => w.toLowerCase() !== goc.toLowerCase())).sort((a, b) => (g.includes(b) ? 1 : 0) - (g.includes(a) ? 1 : 0)).slice(0, 3); dap = tron([goc, ...khac.map(w => /^[A-Z][a-z]/.test(goc) ? w : w[0].toLowerCase() + w.slice(1))]); de = W0.map((w, i) => i === tu ? '<u>____</u>' : esc(w)).join(' '); }
      const say = () => { Voice.say(it.ex, 'emma'); return true; }, h = { go: 'Nghe rồi gõ lại', ghep: 'Ghép lại thành câu', dien: 'Điền từ còn thiếu' }[loai];
      const than = () => loai === 'go' ? `<input id="go" type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ lại câu tiếng Anh" placeholder="Gõ câu bạn nghe được">` : loai === 'ghep' ? '<div class="ghep"></div>' : `<p class="cauen" lang="en">${de}</p><div class="chon3 bon">${dap.map((w, i) => `<button data-a="d:${i}" ${i ? '' : 'data-auto'} lang="en">${TAY ? '' : `<kbd>${i + 1}</kbd> `}${esc(w)}</button>`).join('')}</div>`;
      const veGhep = () => { const e = $('.ghep'); if (e) e.innerHTML = `<div class="oghep" lang="en">${cau.map((c, j) => `<button data-a="b:${j}">${esc(c.w)}</button>`).join('') || '<span>Bấm từng từ theo đúng thứ tự</span>'}</div><div class="khoghep" lang="en">${xao.map((c, j) => `<button data-a="g:${j}" ${cau.includes(c) ? 'disabled' : ''}>${esc(c.w)}</button>`).join('')}</div>`; };
      const cham = d => { ok = d; tk.n++; if (d) tk.dung++; else sai.set(it.id, it); learn(it.id, d, true); Hoc.cham(d); Au.p(d ? 'good' : 'no'); $('.dap').innerHTML = `<b class="${d ? 'dg' : 'sg'}">${d ? 'Đúng rồi' : 'Chưa đúng'}</b><span lang="en">${esc(it.ex)}</span><small>${esc(it.exv)}</small>`; const t = $('[data-a="tiep"]'); t.textContent = 'Câu tiếp'; t.disabled = false; t.focus(); return true; };
      this.show('quiz', `<div class="bang rong on5 on3"><div class="dongho"><i></i><b></b></div><h1>${h}</h1><button class="nghelon" data-a="nghe">${LOA}<b>Nghe lại</b></button><p class="nho">${loai === 'go' && Voice.mode === 'text' ? 'Máy chưa có giọng đọc, dịch câu này: ' : ''}${loai === 'go' && Voice.mode !== 'text' ? '' : esc(it.exv)}</p>${than()}<p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="thoi">Thôi ôn</button><button class="nut" data-a="tiep" ${loai === 'dien' ? 'disabled' : ''}>${loai === 'dien' ? 'Câu tiếp' : 'Kiểm tra'}</button></div></div>`, { dim: 1, back: xong, act: a => {
        if (a === 'nghe') return say(); if (a === 'thoi') return xong(); if (a === 'tiep') { if (ok !== null) return ask(); if (loai === 'go') { const v = $('#go'); if (!v.value.trim()) { v.focus(); return true; } v.disabled = true; return cham(giong(v.value, it.ex)); } if (loai === 'ghep') { if (cau.length < xao.length) return true; return cham(cau.map(c => c.w).join(' ') === W0.join(' ')); } return true; }
        if (ok !== null) return true; const [x, v] = a.split(':'); if (x === 'd') { const w = dap[+v]; $$('.chon3 button').forEach((b, j) => b.classList.add(dap[j] === W0[tu] ? 'dung' : j === +v ? 'sai' : 'mo')); return cham(w === W0[tu]); } if (x === 'g') { cau.push(xao[+v]); veGhep(); const n = $('.khoghep button:not([disabled])') || $('[data-a="tiep"]'); n.focus(); return true; } if (x === 'b') { cau.splice(+v, 1); veGhep(); return true; } } });
      if (loai === 'ghep') { veGhep(); $('.khoghep button')?.focus({ preventScroll: true }); } if (loai === 'go') $('#go').focus({ preventScroll: true }); if (loai !== 'ghep') say(); ve();
    };
    const ve = () => { if (this.sc?.id !== 'quiz' || !$('.dongho')) { clearInterval(tm); return; } const c = Math.max(0, het - performance.now()) / 1000; $('.dongho i').style.transform = `scaleX(${c / 180})`; $('.dongho b').textContent = c > 0 ? `${c / 60 | 0}:${String(c % 60 | 0).padStart(2, '0')}` : 'Câu cuối'; };
    ask(); tm = setInterval(ve, 250);
  }
};

// đề thi: chỉ hỏi những gì đã gặp ở các cung đang mở
// nghe đoạn: [đoạn 2-3 câu, câu hỏi, ba đáp án (câu đầu đúng)]
const DOAN = [
  ['I was going to take the train. But it was full, so I took the night bus.', 'khách đi bằng gì?', ['Xe đêm', 'Tàu lửa', 'Máy bay']],
  ['We stayed in a big hotel last year. This time we want something smaller and quieter.', 'lần này khách muốn chỗ thế nào?', ['Nhỏ và yên tĩnh hơn', 'Lớn hơn năm ngoái', 'Rẻ nhất phố']],
  ['The market closes at six. The supermarket is open until ten, but it is more expensive.', 'nơi nào mở trễ hơn?', ['Siêu thị', 'Chợ', 'Hai nơi như nhau']],
  ['My brother is a doctor. My sister was a teacher, but now she runs a cafe.', 'giờ chị của khách làm gì?', ['Mở quán cà phê', 'Dạy học', 'Bác sĩ']],
  ['It rained all morning, so we stayed in. We are going to visit the museum this afternoon.', 'chiều nay khách định làm gì?', ['Đi bảo tàng', 'Ở trong phòng', 'Đi mua áo mưa']],
  ['I ordered chicken noodles. The waiter brought beef, but it was delicious, so I ate it.', 'khách đã ăn gì?', ['Mì bò', 'Mì gà', 'Không ăn gì']],
  ['Could you pick me up at half past seven? My meeting is at eight, and I do not want to be late.', 'mấy giờ đón khách?', ['Bảy giờ rưỡi', 'Tám giờ', 'Tám giờ rưỡi']],
  ['I lost my wallet on Monday. A student found it and called me the next day.', 'ai tìm thấy cái ví?', ['Một sinh viên', 'Cảnh sát', 'Khách tự tìm thấy']]
];
// n câu hỏi trên cùng một bài nghe hoặc bài đọc; bài nghe được nghe hai lần ở câu đầu, một lần ở câu sau
function cauBai(loai, gd, n) {
  const hop = b => b.hoi.filter(q => q.k === 'tfng' || (q.k === 'abc' && q.a.length === 3)), b = pick(BAI.filter(b => b.loai === loai && b.gd === gd && hop(b).length >= n)), T = Object.values(TFNG);
  return tron(hop(b)).slice(0, n).map((q, i) => ({ h: loai === 'nghe' ? 'bài nghe' : 'bài đọc', bai: b, hoi: q.h, en: b.cau.map(c => c[0]).join(' '), its: [], lan: i ? 1 : 2, a: q.k === 'abc' ? [q.a[q.dung], ...q.a.filter((_, j) => j !== q.dung)] : [TFNG[q.dung], ...T.filter(t => t !== TFNG[q.dung])] }));
}
function deThi(h) {
  const out = [], biet = g => tron(Object.keys(Save.d.it).filter(i => ITEMS[i] && g.includes(ITEMS[i].g)).map(i => ITEMS[i])), L = Object.values(LMD), hai = () => tron(L).slice(0, 4), so = () => pick([3, 4, 5, 6, 7, 8, 9]);
  const nghia = it => ({ h: 'câu này nghĩa là gì?', en: it.ex, its: [it.id], a: [it.exv, ...tron(Object.values(ITEMS).filter(i => i.g === it.g && i.exv !== it.exv)).slice(0, 2).map(i => i.exv)] });
  // mười câu từ vựng của giai đoạn, ưu tiên từ đã gặp
  const tuThi = () => tron(Object.values(ITEMS).filter(i => i.g === 'tu' && i.gd === h)).sort((a, b) => (Save.d.it[b.id] ? 1 : 0) - (Save.d.it[a.id] ? 1 : 0)).slice(0, 10).map(nghia);
  const D = biet(['duong', 'vitri', 'yeucau']), P = biet(['dia']); for (const it of [...D.slice(0, 2), ...P.slice(0, 1), ...biet(['chuyen']).slice(0, 1)]) out.push(nghia(it));
  { const l = hai()[0], t = pick(['left', 'right']), o = t === 'left' ? 'right' : 'left'; out.push({ h: 'khách muốn rẽ thế nào?', en: `Go past the ${l.en}, then turn ${t}.`, its: ['past', t], a: [`Qua khỏi ${l.vi} rồi rẽ ${DV[t]}`, `Qua khỏi ${l.vi} rồi rẽ ${DV[o]}`, `Rẽ ${DV[t]} trước khi tới ${l.vi}`] }); }
  { const i = pick([1, 2, 3]), t = pick(['left', 'right']), r = [1, 2, 3].filter(x => x !== i); out.push({ h: 'rẽ ở đâu?', en: `Take the ${ORD[i]} ${t}.`, its: [ORD[i], t], a: [`Rẽ ${DV[t]} ở ngã ${ORDV[i]}`, `Rẽ ${DV[t]} ở ngã ${ORDV[r[0]]}`, `Rẽ ${DV[t === 'left' ? 'right' : 'left']} ở ngã ${ORDV[i]}`] }); }
  { const t = so(), a = Math.random() < .5; const n = a ? 10 + t : t * 10; out.push({ h: 'số nhà bao nhiêu?', en: `My house number is ${soEn(n)}.`, its: ['so.' + n], a: [String(n), String(a ? t * 10 : 10 + t), String(a ? t * 10 + 5 : t * 10 + 1)] }); }
  { const g = 25 + 5 * (Math.random() * 10 | 0), e = 100; out.push({ h: 'phải thối lại bao nhiêu?', en: `It's ${soEn(g)} thousand, right? Here is one hundred thousand.`, its: ['bt.tien'], a: [tien(e - g), tien(e - g + 10), tien(Math.max(5, e - g - 10))] }); }
  { const [a, b, c] = hai(); out.push({ h: 'khách muốn ghé đâu trước?', en: `Stop at the ${a.en} first, then take me to the ${b.en}.`, its: ['bt.hai'], a: [a.vi, b.vi, c.vi].map(viHoa) }); }
  { const [a, b, c] = hai(); out.push({ h: 'giờ khách muốn tới đâu?', en: `Forget the ${b.en}. Actually, take me to the ${a.en} instead.`, its: ['bt.doi'], a: [a.vi, b.vi, c.vi].map(viHoa) }); }
  if (h > 1) { const t = pick(['left', 'right']), o = t === 'left' ? 'right' : 'left'; out.unshift({ h: 'đi thế nào?', en: `Go up the hill, then turn ${t}.`, its: ['uphill', t], a: [`Lên dốc rồi rẽ ${DV[t]}`, `Xuống dốc rồi rẽ ${DV[t]}`, `Lên dốc rồi rẽ ${DV[o]}`] }); }
  if (h > 2) { // Bằng 3: câu dài hơn, luôn có đủ ba câu về cầu, đối diện và hai ngã rẽ liền
    const t = pick(['left', 'right']), o = t === 'left' ? 'right' : 'left', [a, b, c] = hai(), M3 = [
      Math.random() < .5 ? { h: 'đi thế nào?', en: `Cross the bridge, then turn ${t}.`, its: ['cauqua', t], a: [`Qua cầu rồi rẽ ${DV[t]}`, `Rẽ ${DV[t]} trước khi lên cầu`, `Qua cầu rồi rẽ ${DV[o]}`] } : { h: 'đi thế nào?', en: `Don't cross the bridge. Turn ${t} just before it.`, its: ['cautruoc', t], a: [`Rẽ ${DV[t]} ngay trước cầu`, `Qua cầu rồi rẽ ${DV[t]}`, `Rẽ ${DV[o]} ngay trước cầu`] },
      { h: 'chỗ đó ở đâu?', en: `Pull over in front of the ${a.en}. It's across from the ${b.en}.`, its: ['across', 'front'], a: [`Trước ${a.vi}, đối diện ${b.vi}`, `Trước ${b.vi}, đối diện ${a.vi}`, `Trước ${a.vi}, đối diện ${c.vi}`] },
      { h: 'rẽ theo thứ tự nào?', en: `Go past the ${c.en}, take the second ${t}, and then turn ${o} at the next corner.`, its: ['then2', 'second'], a: [`Ngã ${DV[t]} thứ hai, rồi rẽ ${DV[o]}`, `Ngã ${DV[o]} thứ hai, rồi rẽ ${DV[t]}`, `Ngã ${DV[t]} đầu tiên, rồi rẽ ${DV[o]}`] }];
    if (h > 3) return [...tron([...M3, ...tron(out).slice(0, 2), ...tuThi()]), ...cauBai('nghe', h, 2), ...cauBai('doc', h, 3)];
    out.splice(0, out.length, ...M3, ...tron(out).slice(0, 7)); return tron([...out, ...tuThi()]);
  }
  for (const id of tron(['left', 'after', 'before', 'lights', 'pull', 'front'])) { if (out.length >= 10) break; if (!out.some(q => q.en === ITEMS[id].ex)) out.push(nghia(ITEMS[id])); } const de = tron(out).slice(0, 10);
  return tron([...(h === 2 ? [...tron(DOAN).slice(0, 2).map(d => ({ h: d[1], en: d[0], its: [], a: d[2] })), ...de.slice(0, 8)] : de), ...tuThi()]);
}
