// mg-veso.js: mini game Vé số. Người chơi phiên dịch hai chiều giữa khách nước ngoài và cô bán vé số
'use strict';
const COVESO = {
  skin: '#d9a477', hair: '#2a2026', top: '#c9527e', pant: '#4a3b6b', shoe: '#5a4636', sleeve: .6, w: .98, helmet: ['#ecd9a0', '#c9a860'], face: { lip: '#b3304a', brow: .95, eye: .96, iris: '#3a2016', blush: '#e08a6a' },
  hairFn(k, h) { PAX.emma.hairFn(k, '#2a2026'); k.geo(new T3.ConeGeometry(.31, .19, 24), k.mat(0, .2, -.01, 1, 1, 1), '#ecd9a0'); k.torus(0, .108, -.01, .3, .008, '#c9a860', { rx: Math.PI / 2, ts: 24 }); },
  // túi đeo chéo và xấp vé cầm tay trái
  extra(k, P) { const z = P.chest[2], y = P.chest[1], X = -P.el[0] - .02, Y = P.el[1] - .06, Q = P.el[2] + .12; k.limb([-.13, y + .13, z + .07], [.12, y - .18, z + .14], .014, .014, '#5a3b2a'); k.box(.12, y - .26, z + .13, .17, .15, .08, '#8a5a34'); for (let i = 0; i < 5; i++) k.box(X + (i - 2) * .035, Y + .1 - Math.abs(i - 2) * .012, Q + i * .006, .06, .15, .006, ['#ffd23b', '#ff8fb8', '#8fd6f2', '#9be08a', '#ff9b5c'][i], { rz: (2 - i) * .16 }); }
};
// hai chiều: kv(...) khách nói tiếng Anh, chọn câu Việt; vk(...) cô bán vé nói tiếng Việt, chọn câu Anh
const kv = (en, vi, a, its = [], why = '') => ({ chieu: 'kv', k: 'chon', en, vi, av: 1, h: 'Nói lại cho cô Sáu bằng tiếng Việt', a: a.map(x => [x]), its, why });
const vk = (vn, a, its = [], why = '') => ({ chieu: 'vk', k: 'chon', en: vn, vn: 1, h: 'Nói lại cho khách bằng tiếng Anh', a, its, why });
const vkx = (vn, mau, du, its = []) => ({ chieu: 'vk', k: 'xep', en: vn, vn: 1, h: 'Xếp câu tiếng Anh để nói với khách', vi: vn, mau, cau: tachMau(mau), du, its });
const ts = (en, vi, ve) => ({ k: 'so', en, vi, ve, dung: ve * 10, dv: 'nghìn đồng', h: `Mỗi vé 10 nghìn. Khách phải trả bao nhiêu?`, its: ['tu.lottery'] });
const vs = (id, nv, ...buoc) => kich('veso', 1, id, { nv, buoc });

vs('hoi-gia', 'emma',
  kv('Excuse me, what are these?', 'Xin lỗi, mấy cái này là gì vậy?', ['Khách hỏi cô bán gì.', 'Khách hỏi cô mấy tuổi.', 'Khách hỏi đường.'], ['tu.excuse-me']),
  vk('Vé số đó con. Mua giúp cô vài tờ đi.', [['They are lottery tickets. Would you like some?', 'Đây là vé số. Bạn mua vài tờ nhé?'], ['They are bus tickets. Get on, please.', 'Đây là vé xe. Mời lên xe.'], ['They are free maps. Take one.', 'Đây là bản đồ miễn phí. Lấy một tờ đi.']], ['tu.lottery']),
  kv('How much is one ticket?', 'Một vé bao nhiêu tiền?', ['Một vé bao nhiêu tiền cô?', 'Còn bao nhiêu vé cô?', 'Mấy giờ rồi cô?'], ['tu.ticket'], '“How much” hỏi giá, “how many” hỏi số lượng.'),
  vkx('Mười nghìn một tờ.', "It's ten thousand dong.", ['hundred', 'two'], ['tu.lottery']),
  ts('OK. Two tickets, please.', 'Được. Cho tôi hai vé.', 2),
  vk('Cảm ơn con. Chúc con may mắn!', [['Thank you. Good luck!', 'Cảm ơn. Chúc may mắn!'], ['Sorry. Bad luck!', 'Xin lỗi. Xui rồi!'], ['Hello. See you!', 'Xin chào. Hẹn gặp!']], ['tu.lucky']));
vs('nhieu-ve', 'jack',
  kv('I want to buy five tickets for my friends.', 'Tôi muốn mua năm vé cho bạn bè.', ['Khách muốn mua năm vé tặng bạn.', 'Khách có năm người bạn bán vé.', 'Khách muốn bán năm vé.'], ['tu.ticket']),
  vk('Lấy cùng một số hay khác số?', [['The same number or different numbers?', 'Cùng số hay khác số?'], ['Your phone number, please?', 'Cho xin số điện thoại?'], ['Which room number?', 'Phòng số mấy?']]),
  kv('Different numbers, please.', 'Khác số nhé.', ['Cho năm tờ khác số nhau.', 'Cho năm tờ giống nhau.', 'Đổi cho khách chỗ khác.']),
  ts('Five tickets. How much is that?', 'Năm vé. Hết bao nhiêu vậy?', 5),
  vkx('Đây là vé của bạn.', 'Here are your tickets.', ['my', 'there'], ['tu.ticket']),
  vk('Trúng nhớ quay lại thăm cô nha!', [['If you win, come back and visit her!', 'Nếu trúng thì quay lại thăm cô ấy nhé!'], ['If you lose, go home!', 'Nếu thua thì về nhà đi!'], ['She will visit you tomorrow.', 'Mai cô ấy tới thăm bạn.']]));
vs('ngay-xo', 'priya',
  kv('When can I check the result?', 'Khi nào tôi dò kết quả được?', ['Chừng nào có kết quả vậy cô?', 'Kết quả ở đâu vậy cô?', 'Ai trúng vậy cô?'], [], '“When” hỏi thời gian.'),
  vk('Chiều nay xổ, khoảng bốn giờ rưỡi.', [['This afternoon, at about half past four.', 'Chiều nay, khoảng bốn giờ rưỡi.'], ['Tomorrow morning, at half past four.', 'Sáng mai, lúc bốn giờ rưỡi.'], ['This afternoon, at about five.', 'Chiều nay, khoảng năm giờ.']]),
  kv('Great. Can I check it on my phone?', 'Hay quá. Tôi dò trên điện thoại được không?', ['Dò trên điện thoại được không cô?', 'Gọi điện cho cô được không?', 'Mua điện thoại ở đâu cô?'], ['tu.phone']),
  vkx('Được, chụp hình tờ vé lại đi.', 'Yes, take a photo of your ticket.', ['buy', 'bill'], ['tu.photo', 'tu.ticket']),
  ts('Good idea. Three tickets, please.', 'Ý hay đó. Cho tôi ba vé.', 3),
  vk('Giữ vé cẩn thận, đừng để mất.', [['Be careful. Do not lose your tickets.', 'Cẩn thận. Đừng làm mất vé.'], ['Be quiet. Do not talk.', 'Im lặng. Đừng nói chuyện.'], ['Be quick. Do not wait.', 'Nhanh lên. Đừng đợi.']], ['tu.careful']));
vs('tu-choi', 'kenji',
  vk('Mua giúp cô một tờ đi con.', [['Would you like to buy a ticket?', 'Bạn muốn mua một vé không?'], ['Would you like a receipt?', 'Bạn có cần hoá đơn không?'], ['Would you like to sell a ticket?', 'Bạn muốn bán một vé không?']], ['tu.ticket']),
  kv("No, thank you. I don't have any cash.", 'Không, cảm ơn. Tôi không có tiền mặt.', ['Khách cảm ơn cô, khách không mang tiền mặt.', 'Khách nói cô thối tiền thiếu.', 'Khách muốn đổi tiền mặt.'], ['tu.cash']),
  vk('Không sao đâu con. Quét mã cũng được.', [['No problem. You can scan the code.', 'Không sao. Bạn quét mã được.'], ['No problem. You can pay tomorrow.', 'Không sao. Mai trả cũng được.'], ['No, you must pay cash.', 'Không, phải trả tiền mặt.']], ['tu.no-problem', 'tu.scan']),
  ts("Oh, really? Then I'll take one.", 'Ồ, vậy hả? Vậy tôi lấy một vé.', 1),
  vkx('Cô vui lắm, cảm ơn con.', 'She is very happy. Thank you.', ['angry', 'are'], ['tu.happy']),
  kv('She is very friendly. Have a nice day!', 'Cô ấy thân thiện quá. Chúc một ngày vui!', ['Khách khen cô thân thiện, chúc cô một ngày vui.', 'Khách nói hôm nay cô bận.', 'Khách hỏi hôm nay thứ mấy.'], ['tu.friendly']));
vs('thoi-tien', 'brown',
  kv('I would like four tickets, please.', 'Cho tôi bốn vé.', ['Khách lấy bốn vé.', 'Khách trả lại bốn vé.', 'Khách hỏi vé số bốn.'], ['tu.ticket']),
  ts('How much are four tickets?', 'Bốn vé bao nhiêu tiền?', 4),
  kv('Here is one hundred thousand. Do you have change?', 'Đây là một trăm nghìn. Cô có tiền thối không?', ['Khách đưa một trăm nghìn, cô có tiền thối không?', 'Khách đưa mười nghìn, vậy là đủ rồi.', 'Khách muốn đổi vé khác.'], ['tu.change']),
  vk('Có chứ. Thối lại sáu mươi nghìn nè.', [['Yes. Here is sixty thousand back.', 'Có. Thối lại sáu mươi nghìn đây.'], ['Yes. Here is sixteen thousand back.', 'Có. Thối lại mười sáu nghìn đây.'], ['No. You need sixty thousand more.', 'Không. Bạn thiếu sáu mươi nghìn.']], ['tu.change'], '“Sixty” là 60, “sixteen” là 16.'),
  kv('Thank you. Please keep twenty.', 'Cảm ơn. Cô giữ lại hai mươi nhé.', ['Khách biếu cô hai mươi nghìn.', 'Khách đòi thêm hai mươi nghìn.', 'Khách muốn hai mươi vé.']),
  vkx('Trời ơi, bạn tốt bụng quá!', 'You are so kind!', ['is', 'angry']));
vs('so-dep', 'olu',
  kv('My lucky number is seven. Do you have it?', 'Số may mắn của tôi là số bảy. Cô có không?', ['Khách thích số bảy, cô có tờ nào không?', 'Khách bảy tuổi thì gặp cô rồi.', 'Khách tới lúc bảy giờ.'], ['tu.lucky']),
  vk('Có, tờ này đuôi bảy mươi bảy.', [['Yes, this one ends in seventy-seven.', 'Có, tờ này đuôi bảy mươi bảy.'], ['Yes, this one ends in seventeen.', 'Có, tờ này đuôi mười bảy.'], ['No, there are only seven left.', 'Không, chỉ còn bảy tờ.']], [], '“Seventy-seven” là 77, “seventeen” là 17.'),
  kv("Wow, that's perfect! Any more like this?", 'Tuyệt quá! Còn tờ nào giống vậy không?', ['Khách thích lắm, hỏi còn tờ nào giống vậy không.', 'Khách chê xấu, muốn đổi tờ khác.', 'Khách nói nhiều quá rồi.']),
  vkx('Còn sáu tờ nữa.', 'There are six more.', ['is', 'no']),
  ts("I'll take seven tickets.", 'Tôi lấy bảy vé.', 7),
  vk('Số đẹp lắm, hy vọng con trúng lớn!', [['Nice number. I hope you win big!', 'Số đẹp. Mong bạn trúng lớn!'], ['Nice number. Call me later!', 'Số đẹp. Gọi tôi sau nhé!'], ['Wrong number. Try again!', 'Nhầm số. Thử lại đi!']]));
vs('lam-lau', 'marie',
  kv('How long have you worked here?', 'Cô làm ở đây bao lâu rồi?', ['Cô bán ở đây lâu chưa?', 'Cô bán ở đâu?', 'Cô bán bao nhiêu một tờ?'], [], '“How long” hỏi khoảng thời gian.'),
  vk('Cũng hai mươi năm rồi.', [['For twenty years.', 'Hai mươi năm rồi.'], ['For twelve years.', 'Mười hai năm rồi.'], ['For twenty days.', 'Hai mươi ngày rồi.']]),
  kv('Wow! You must walk a lot. Are you tired?', 'Chà! Chắc cô đi bộ nhiều lắm. Cô có mệt không?', ['Khách hỏi cô đi nhiều có mệt không.', 'Khách hỏi cô đi đâu.', 'Khách nói khách mệt rồi.'], ['tu.walk', 'tu.tired']),
  vkx('Mệt, mà cô thích gặp mọi người.', 'Yes, but she likes meeting people.', ['like', 'not']),
  ts("I'd like six tickets, please.", 'Cho tôi sáu vé.', 6),
  vk('Cảm ơn con, nhớ uống nước nha, trời nóng.', [["Thanks. It's hot, so drink some water.", 'Cảm ơn. Trời nóng, nhớ uống nước.'], ["Thanks. It's cold, so wear a coat.", 'Cảm ơn. Trời lạnh, mặc áo ấm vào.'], ["Thanks. It's late, so go to bed.", 'Cảm ơn. Trễ rồi, đi ngủ đi.']]));
vs('doi-ve', 'sofia',
  kv('Sorry, can I change this ticket?', 'Xin lỗi, tôi đổi tờ này được không?', ['Khách xin đổi tờ vé này.', 'Khách xin thêm một tờ.', 'Khách làm mất vé rồi.'], ['tu.ticket']),
  vk('Được, con chọn tờ khác đi.', [['Sure. Choose another one.', 'Được. Chọn tờ khác đi.'], ['Sorry. You cannot change it.', 'Xin lỗi. Không đổi được.'], ['Sure. Come back next week.', 'Được. Tuần sau quay lại.']]),
  kv('This one, please. It has my birthday on it.', 'Cho tôi tờ này. Nó có ngày sinh của tôi.', ['Khách lấy tờ này vì trùng ngày sinh.', 'Hôm nay là sinh nhật cô hả?', 'Khách muốn mua bánh sinh nhật.']),
  vkx('Chúc bạn may mắn!', 'Good luck to you!', ['bad', 'for'], ['tu.lucky']),
  ts('And two more. So three tickets, please.', 'Và thêm hai tờ. Vậy là ba vé.', 3),
  vk('Con dễ thương quá, hẹn gặp lại.', [['You are very sweet. See you again!', 'Bạn dễ thương quá. Hẹn gặp lại!'], ['You are very late. Go now!', 'Bạn trễ quá. Đi đi!'], ['It is very sweet. No sugar!', 'Ngọt quá. Không đường!']], ['tu.sweet'], 'Nói về người, “sweet” là dễ thương.'));
vs('tang-qua', 'emma',
  kv('Is a lottery ticket a good gift here?', 'Ở đây tặng vé số có được không?', ['Tặng vé số làm quà được không cô?', 'Cô có bán quà lưu niệm không?', 'Vé số này được tặng hả cô?'], ['tu.gift', 'tu.lottery']),
  vk('Được chứ, người ta hay tặng dịp Tết.', [['Yes, people often give them at Tet.', 'Có, người ta hay tặng dịp Tết.'], ['Yes, but never at Tet.', 'Có, nhưng không bao giờ dịp Tết.'], ['No, people never give gifts.', 'Không, không ai tặng quà cả.']], ['tu.lunar-new-year']),
  kv('Lovely! I need eight for my family.', 'Hay quá! Tôi cần tám tờ cho gia đình.', ['Khách cần tám tờ cho gia đình.', 'Gia đình khách có tám nhà.', 'Tám giờ khách về với gia đình.'], ['tu.family']),
  ts('Eight tickets. How much?', 'Tám vé. Bao nhiêu vậy?', 8),
  vkx('Cho cô xin tiền mặt.', 'Cash, please.', ['card', 'thanks'], ['tu.cash']),
  vk('Gửi lời chúc sức khoẻ tới gia đình con.', [['She wishes your family good health.', 'Cô ấy chúc gia đình bạn mạnh khoẻ.'], ['She wants to meet your family.', 'Cô ấy muốn gặp gia đình bạn.'], ['She thinks your family is big.', 'Cô ấy nghĩ gia đình bạn đông.']], ['tu.family']));
vs('troi-mua', 'jack',
  kv("It's raining! Do you want to stand here with us?", 'Mưa rồi! Cô vào đây đứng với chúng tôi không?', ['Mưa rồi, khách mời cô vào đứng chung.', 'Mưa rồi, khách muốn mua áo mưa.', 'Khách hỏi chừng nào mưa.'], ['tu.rain']),
  vk('Cảm ơn con, cô ướt hết vé rồi.', [['Thank you. Her tickets are getting wet.', 'Cảm ơn. Vé của cô ấy bị ướt.'], ['Thank you. Her tickets are finished.', 'Cảm ơn. Cô ấy bán hết vé rồi.'], ['Thank you. Her umbrella is new.', 'Cảm ơn. Dù của cô ấy mới.']], ['tu.ticket']),
  kv('Take my umbrella. I have a raincoat.', 'Cô lấy dù của tôi đi. Tôi có áo mưa rồi.', ['Khách cho cô cây dù, khách có áo mưa rồi.', 'Khách mượn cô cây dù.', 'Khách muốn mua áo mưa của cô.'], ['tu.umbrella', 'tu.raincoat']),
  vkx('Bạn tử tế quá.', "That's very kind of you.", ['me', 'bad']),
  ts("I'll buy nine tickets too!", 'Tôi mua luôn chín vé!', 9),
  vk('Hôm nay cô về sớm được rồi!', [['Now she can go home early!', 'Giờ cô ấy về sớm được rồi!'], ['Now she must work late!', 'Giờ cô ấy phải làm trễ!'], ['Now she is very early!', 'Giờ cô ấy tới sớm quá!']], ['tu.early']));

Mini.dk('veso', { ten: 'Vé số', mo: 'phiên dịch cho cô bán vé số', gd: 1, nv: COVESO, moi: () => 'Cô bán vé số nhờ bạn phiên dịch', tao(gd) {
  const s = kichHop('veso', gd), d = s.buoc.map(b => ({ ...b, ai: b.vn ? 'emma' : s.nv, ten: b.vn ? 'Cô Sáu bán vé số' : PX[s.nv].name, dien: b.vn ? COVESO : s.nv }));
  // lên giai đoạn sau thì tự nói câu tiếng Anh thay vì chọn
  if (gd > 1) for (const b of d) if (b.chieu === 'vk' && (gd > 2 || b.k === 'chon')) { const c = b.k === 'chon' ? b.a[0][0] : b.mau; Object.assign(b, gd > 2 ? { k: 'noi', mau: c, vi: '', h: 'Nói với khách bằng tiếng Anh' } : { k: 'xep', cau: tachMau(c), mau: c, du: b.du || [], h: 'Xếp câu tiếng Anh để nói với khách' }); }
  return { nv: d[0].dien, buoc: d };
} });
