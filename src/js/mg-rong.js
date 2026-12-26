// mg-rong.js: mini game Hàng rong. Người chơi đứng bán: nghe khách gọi món, trả lời về món, tính tiền
'use strict';
const MONR = Object.fromEntries(Object.entries({
  banhmi: ['a banh mi', 'banh mi', 'bánh mì', 25], trada: ['an iced tea', 'iced teas', 'trà đá', 5], nuocmia: ['a sugarcane juice', 'sugarcane juices', 'nước mía', 15], che: ['a cup of che', 'cups of che', 'ly chè', 20],
  dua: ['a fresh coconut', 'fresh coconuts', 'dừa tươi', 25], goicuon: ['a plate of spring rolls', 'plates of spring rolls', 'dĩa gỏi cuốn', 35], nonla: ['a conical hat', 'conical hats', 'nón lá', 60], cafe: ['an iced milk coffee', 'iced milk coffees', 'cà phê sữa đá', 25], flan: ['a caramel custard', 'caramel custards', 'bánh flan', 15], quat: ['a paper fan', 'paper fans', 'quạt giấy', 40]
}).map(([id, [mot, nhieu, vi, gia]]) => [id, { id, mot, nhieu, vi, gia }]));
// bốn mức sạp: mức cao có thêm món, từ mức 2 thêm một khách mỗi ván
const SAP = [{ id: 'met', ten: 'Mẹt tre', gia: 0, mon: ['banhmi', 'trada', 'nuocmia', 'che'] }, { id: 'xe', ten: 'Xe đẩy', gia: 60, mon: ['dua', 'goicuon'] }, { id: 'du', ten: 'Xe đẩy có dù', gia: 150, mon: ['nonla', 'cafe'] }, { id: 'quay', ten: 'Quầy đầu phố', gia: 300, mon: ['flan', 'quat'] }];
const mucSap = () => clamp(Save.d.sap | 0, 0, SAP.length - 1), monSap = (m = mucSap()) => SAP.slice(0, m + 1).flatMap(s => s.mon);
function muaSap() { const s = SAP[mucSap() + 1]; if (!s || Save.d.money < s.gia) return false; Save.d.money -= s.gia; Save.d.sap = mucSap() + 1; Save.put(); return true; }

// kịch bản: câu khách hỏi về một món và ba câu đáp
const hr = (id, mon, en, vi, a, why, its = []) => kich('hangrong', 2, id, { mon, en, vi, a, why, its });
hr('banhmi-gi', 'banhmi', 'What exactly is a banh mi?', 'Bánh mì chính xác là món gì?', [["It's a Vietnamese baguette sandwich.", 'Là bánh mì kẹp kiểu Việt Nam.'], ["It's a bowl of hot noodles.", 'Là một tô mì nóng.'], ["It's a sweet fruit drink.", 'Là nước trái cây ngọt.']], 'Tả món lạ bằng thứ khách đã biết: baguette, sandwich.');
hr('banhmi-cay', 'banhmi', "I can't eat spicy food. Is it spicy?", 'Tôi không ăn cay được. Món này có cay không?', [['I can make it without chili.', 'Tôi làm không ớt được.'], ['I can add more chili.', 'Tôi thêm ớt được.'], ['Yes, chili is red.', 'Vâng, ớt màu đỏ.']], 'Khách không ăn cay, nên đề nghị bỏ ớt.', ['tu.spicy']);
hr('banhmi-chay', 'banhmi', "I'm vegetarian. Do you have one without meat?", 'Tôi ăn chay. Có ổ nào không thịt không?', [['Yes, I have one with tofu.', 'Có, tôi có loại nhân đậu hũ.'], ['Yes, I have one with pork.', 'Có, tôi có loại nhân thịt heo.'], ['Yes, I like meat.', 'Vâng, tôi thích thịt.']], '“Vegetarian” là người ăn chay, không ăn thịt.');
hr('banhmi-tuoi', 'banhmi', 'Did you bake the bread this morning?', 'Bánh này nướng sáng nay hả?', [['Yes, it came out an hour ago.', 'Đúng, mới ra lò một tiếng trước.'], ['Yes, I will bake it last week.', 'Vâng, tôi sẽ nướng tuần trước.'], ['No, the morning is long.', 'Không, buổi sáng dài lắm.']], 'Chuyện đã xảy ra thì dùng quá khứ: came, baked.');
hr('che-gi', 'che', "I've never tried che. What is it?", 'Tôi chưa ăn chè bao giờ. Đó là món gì?', [["It's a sweet dessert soup.", 'Là món tráng miệng ngọt, nhiều nước.'], ["It's a salty meat soup.", 'Là món canh thịt mặn.'], ["It's a kind of hat.", 'Là một loại nón.']], 'Chè là món tráng miệng: dessert.');
hr('che-trong', 'che', "What's inside it?", 'Bên trong có gì vậy?', [['Beans, coconut milk and ice.', 'Đậu, nước cốt dừa và đá.'], ['A table, a chair and a lamp.', 'Bàn, ghế và đèn.'], ['It is inside the house.', 'Nó ở trong nhà.']], '“What’s inside” hỏi nguyên liệu.');
hr('che-ngot', 'che', 'Could I have it less sweet?', 'Cho tôi ít ngọt hơn được không?', [["Sure. I'll add less sugar.", 'Được chứ. Tôi cho ít đường hơn.'], ["Sure. I'll add more sugar.", 'Được chứ. Tôi cho thêm đường.'], ['Sure. You are very sweet.', 'Được chứ. Bạn dễ thương quá.']], '“Less sweet” là ít ngọt hơn.', ['tu.sweet', 'tu.sugar']);
hr('mia-gi', 'nuocmia', 'Is this juice made from fruit?', 'Nước này làm từ trái cây hả?', [["No, it's made from sugarcane.", 'Không, nó làm từ cây mía.'], ["No, it's made from rice.", 'Không, nó làm từ gạo.'], ['Yes, I made a mistake.', 'Vâng, tôi làm sai.']], '“Made from” nói về nguyên liệu.');
hr('mia-da', 'nuocmia', 'No ice for me, please. My throat hurts.', 'Đừng bỏ đá nhé. Tôi bị đau họng.', [['OK, no ice. Get well soon!', 'Được, không đá. Mau khoẻ nhé!'], ['OK, extra ice for you!', 'Được, thêm đá cho bạn!'], ['OK, ice is cold.', 'Được, đá thì lạnh.']], 'Nhắc lại yêu cầu để khách yên tâm.', ['tu.ice']);
hr('trada-gia', 'trada', "Why is your tea cheaper than the cafe's?", 'Sao trà của bạn rẻ hơn quán cà phê vậy?', [["Because I don't pay rent for a shop.", 'Vì tôi không phải thuê mặt bằng.'], ['Because the cafe is cheaper.', 'Vì quán cà phê rẻ hơn.'], ['Because tea is a drink.', 'Vì trà là đồ uống.']], '“Why” cần câu trả lời có lý do, bắt đầu bằng “Because”.', ['tu.cheap']);
hr('dua-uong', 'dua', 'How do I drink this?', 'Cái này uống sao vậy?', [["I'll cut the top, then use a straw.", 'Tôi chặt phần đầu, rồi bạn dùng ống hút.'], ["I'll cut the straw, then eat it.", 'Tôi cắt ống hút, rồi ăn nó.'], ['You drink it yesterday.', 'Bạn uống nó hôm qua.']], '“How” hỏi cách làm.');
hr('cuon-dau', 'goicuon', "I'm allergic to peanuts. Is this safe?", 'Tôi dị ứng đậu phộng. Món này ăn được không?', [["The sauce has peanuts, so I'll leave it out.", 'Nước chấm có đậu phộng, tôi sẽ bỏ ra.'], ['Yes, there are lots of peanuts.', 'Vâng, có nhiều đậu phộng lắm.'], ['Yes, the street is safe.', 'Vâng, đường này an toàn.']], 'Dị ứng là chuyện quan trọng, phải nói rõ món có gì.', ['tu.allergic']);
hr('non-lam', 'nonla', 'Did you make this hat yourself?', 'Nón này bạn tự làm hả?', [['My aunt made it by hand.', 'Dì tôi làm bằng tay đó.'], ['My aunt has two hands.', 'Dì tôi có hai bàn tay.'], ['It makes me a hat.', 'Nó làm cho tôi cái nón.']], '“By hand” là làm bằng tay.');
hr('cafe-manh', 'cafe', 'Is it stronger than normal coffee?', 'Nó đậm hơn cà phê thường không?', [['Yes, but the milk makes it smoother.', 'Có, nhưng sữa làm nó dịu hơn.'], ['Yes, I go to the gym.', 'Vâng, tôi có tập gym.'], ['No, normal people drink it.', 'Không, người bình thường uống nó.']], 'Cà phê “strong” là đậm, không phải khoẻ.');

// đơn hàng: một hoặc hai món, có lúc khách đổi ý; can luôn là đơn cuối
function donRong(mon, co) {
  const n = 1 + Math.random() * 3 | 0, k = pick(co.filter(i => i !== mon)), q = 1 + Math.random() * 2 | 0, E = (i, x) => demHang(MONR[i], x), V = (i, x) => `${x} ${MONR[i].vi}`, r = Math.random(), m2 = n === 3 ? 2 : n + 1;
  if (r < .22) return { en: `Hi! ${HOA(E(mon, n))}, please. Oh, sorry, make that ${soEn(m2)}.`, vi: `Chào! Cho tôi ${V(mon, n)}. À, xin lỗi, đổi thành ${m2} nhé.`, can: { [mon]: m2 }, doi: 1 };
  if (r < .44) return { en: `Can I have ${E(mon, n)} and ${E(k, q)}? Actually, forget the ${q === 1 ? MONR[k].mot.replace(/^an? /, '') : MONR[k].nhieu}.`, vi: `Cho tôi ${V(mon, n)} và ${V(k, q)}. À mà thôi, bỏ món ${MONR[k].vi} đi.`, can: { [mon]: n }, doi: 1 };
  if (r < .7) return { en: `I'd like ${E(mon, n)}, please.`, vi: `Cho tôi ${V(mon, n)}.`, can: { [mon]: n } };
  return { en: `Could I get ${E(mon, n)} and ${E(k, q)}?`, vi: `Cho tôi ${V(mon, n)} và ${V(k, q)} được không?`, can: { [mon]: n, [k]: q } };
}

Mini.dk('hangrong', { ten: 'Hàng rong', mo: 'đứng bán bánh mì, chè cho khách', gd: 2, tao(gd) {
  const m = mucSap(), co = monSap(m), so = m >= 2 ? 4 : 3, K = KICH.hangrong.filter(k => k.gd <= gd && co.includes(k.mon)).map(k => [k, Math.random() + (k.gd === gd ? .35 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, so).map(x => x[0]), N = tron(Object.keys(PX)).slice(0, so), buoc = [];
  K.forEach((s, i) => {
    const d = donRong(s.mon, co), nv = { ai: N[i], dien: N[i] }, tong = Object.entries(d.can).reduce((t, [x, n]) => t + MONR[x].gia * n, 0), hoi = { ...nv, en: s.en, vi: s.vi, h: `Khách ${i + 1}/${so}: trả lời câu hỏi`, why: s.why, its: s.its };
    buoc.push({ k: 'gio', ...nv, en: d.en, vi: d.vi, h: `Khách ${i + 1}/${so}: gọi món gì?`, hang: co.map(x => MONR[x]), can: d.can, doi: d.doi, its: ['tu.order'] });
    buoc.push(gd < 3 || i % 2 ? { ...hoi, k: 'chon', a: s.a } : { ...hoi, k: 'noi', mau: s.a[0][0], dap: s.a[0][1], h: `Khách ${i + 1}/${so}: nói câu trả lời` });
    buoc.push({ k: 'so', ...nv, en: 'How much is that altogether?', vi: 'Tất cả bao nhiêu tiền?', h: `Tính tiền: ${Object.entries(d.can).map(([x, n]) => `${n} ${MONR[x].vi} (${tien(MONR[x].gia)})`).join(', ')}`, dung: tong, dv: 'nghìn đồng', its: [] });
  });
  return { nv: N[0], buoc };
} });
