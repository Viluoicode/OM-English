// lang.js: toàn bộ nội dung tiếng Anh. Muốn thêm câu mới thì sửa ở đây.
'use strict';

// ---------- Sổ tay: mỗi mục là một điều cần thuộc ----------
const ITEMS = {}; // id -> {en, vi, ex, exv, g}
const item = (g, id, en, vi, ex, exv, ipa) => { ITEMS[id] = { id, g, en, vi, ex: ex || en, exv: exv || vi, ipa }; };
for (const k in LMD) item('dia', 'lm.' + k, LMD[k].en, LMD[k].vi, `Stop at the ${LMD[k].en}, please.`, `Cho tôi dừng ở ${LMD[k].vi} nhé.`, LMD[k].ipa);
item('duong', 'uphill', 'go up the hill', 'đi lên dốc', 'Go up the hill, then turn left.', 'Lên dốc rồi rẽ trái.');
item('duong', 'downhill', 'go down the hill', 'đi xuống dốc', 'Go down the hill, then turn right.', 'Xuống dốc rồi rẽ phải.');
item('duong', 'top', 'at the top of the hill', 'ở đỉnh dốc', 'Turn right at the top of the hill.', 'Lên tới đỉnh dốc thì rẽ phải.');
item('duong', 'bottom', 'at the bottom of the hill', 'ở chân dốc', 'Turn left at the bottom of the hill.', 'Xuống tới chân dốc thì rẽ trái.');
item('duong', 'then2', 'and then', 'rồi sau đó', 'Take the first left, and then turn right at the next corner.', 'Rẽ trái ở ngã đầu tiên, rồi rẽ phải ở góc đường tới.');
item('duong', 'cauqua', 'cross the bridge', 'đi qua cầu', 'Cross the bridge, then turn left.', 'Qua cầu rồi rẽ trái.');
item('duong', 'cautruoc', 'before the bridge', 'trước khi lên cầu', "Don't cross the bridge. Turn right just before it.", 'Đừng qua cầu. Rẽ phải ngay trước cầu.');
item('duong', 'left', 'turn left', 'rẽ trái', 'Turn left at the next corner.', 'Rẽ trái ở góc đường tới.');
item('duong', 'right', 'turn right', 'rẽ phải', 'Turn right at the next corner.', 'Rẽ phải ở góc đường tới.');
item('duong', 'straight', 'go straight', 'đi thẳng', 'Keep going straight.', 'Cứ đi thẳng.');
item('duong', 'after', 'after', 'sau khi qua', 'Turn left after the bakery.', 'Qua tiệm bánh thì rẽ trái.');
item('duong', 'before', 'before', 'trước khi tới', 'Turn right before the bank.', 'Rẽ phải trước khi tới ngân hàng.');
item('duong', 'lights', 'at the traffic lights', 'ở chỗ đèn giao thông', 'Turn left at the traffic lights.', 'Tới đèn giao thông thì rẽ trái.');
item('duong', 'first', 'the first left', 'ngã rẽ trái đầu tiên', 'Take the first left.', 'Rẽ trái ở ngã đầu tiên.');
item('duong', 'second', 'the second right', 'ngã rẽ phải thứ hai', 'Take the second right.', 'Rẽ phải ở ngã thứ hai.');
item('duong', 'third', 'the third left', 'ngã rẽ trái thứ ba', 'Take the third left.', 'Rẽ trái ở ngã thứ ba.');
item('duong', 'past', 'go past', 'đi qua khỏi', 'Go past the school, then turn left.', 'Đi qua khỏi trường học rồi rẽ trái.');
item('duong', 'uturn', 'turn around', 'quay đầu xe', 'We went the wrong way. Please turn around.', 'Mình đi sai rồi. Quay đầu lại giúp tôi.');
item('duong', 'pull', 'pull over', 'tấp vào lề', 'Pull over here, please.', 'Tấp vào lề chỗ này giúp tôi.');
item('vitri', 'onright', 'on the right', 'bên tay phải', "It's on the right.", 'Chỗ đó ở bên phải.');
item('vitri', 'onleft', 'on the left', 'bên tay trái', "It's on the left.", 'Chỗ đó ở bên trái.');
item('vitri', 'front', 'in front of', 'ngay trước', 'Stop in front of the cinema.', 'Dừng ngay trước rạp phim.');
item('vitri', 'justpast', 'just past', 'vừa qua khỏi', "It's just past the pharmacy.", 'Đi qua khỏi nhà thuốc một chút là tới.');
item('vitri', 'justbefore', 'just before', 'ngay trước khi tới', 'Stop just before the hotel.', 'Dừng ngay trước khi tới khách sạn.');
item('vitri', 'across', 'across from', 'đối diện', "It's across from the school.", 'Chỗ đó đối diện trường học.');
item('vitri', 'corner', 'at the corner', 'ở góc đường', 'Turn right at the next corner.', 'Rẽ phải ở góc đường tới.');

// ---------- Yêu cầu giữa đường: phải làm đúng bằng tay lái ----------
const REQ = [
  { id: 'slow', lv: 1, en: ['Slow down, please!', 'Could you slow down a little?', "You're going a bit too fast for me."], vi: ['Chạy chậm lại giúp tôi!', 'Bạn chạy chậm lại chút được không?', 'Bạn chạy hơi nhanh so với tôi đó.'], ok: ["Much better, thank you."], okv: ['Đỡ nhiều rồi, cảm ơn bạn.'], hint: 'Giảm ga cho chậm lại' },
  { id: 'fast', lv: 1, en: ['Faster, please! I am late.', 'Could you go a bit faster?', "I'm running late. Can you step on it?"], vi: ['Nhanh lên giúp tôi! Tôi trễ rồi.', 'Bạn chạy nhanh hơn chút được không?', 'Tôi sắp trễ rồi. Tăng tốc được không?'], ok: ['Great, now we are moving!'], okv: ['Hay quá, giờ mới gọi là chạy!'], hint: 'Giữ phím chạy nhanh' },
  { id: 'stop', lv: 1, en: ['Stop here for a second, please.', 'Can you stop for a moment? I want to take a photo.', 'Hang on, could you pull over for a minute?'], vi: ['Dừng ở đây một chút giúp tôi.', 'Bạn dừng một lát được không? Tôi muốn chụp ảnh.', 'Khoan đã, bạn tấp vào một phút được không?'], ok: ["Perfect. OK, let's go!"], okv: ['Tuyệt. Rồi, đi thôi!'], hint: 'Dừng hẳn xe lại' },
  { id: 'horn', lv: 1, en: ['Honk the horn, please!', 'Can you honk? That guy is not looking.', 'Give him a little beep, would you?'], vi: ['Bấm còi giúp tôi!', 'Bạn bấm còi được không? Anh kia không để ý.', 'Bíp anh ấy một cái giùm nhé?'], ok: ['Ha! That worked.'], okv: ['Ha! Có tác dụng kìa.'], hint: 'Bấm còi' },
  { id: 'light', lv: 1, en: ['Turn on your lights, please.', "It's hard to see. Can you turn on the headlight?", "Your headlight is off. Would you mind switching it on?"], vi: ['Bật đèn lên giúp tôi.', 'Khó nhìn quá. Bạn bật đèn trước được không?', 'Đèn trước đang tắt. Bạn bật lên giùm nhé?'], ok: ['That is much safer.'], okv: ['Vậy an toàn hơn nhiều.'], hint: 'Bật đèn xe' }
];
const RI = { slow: ['slow down', 'chạy chậm lại'], fast: ['go faster', 'chạy nhanh hơn'], stop: ['stop for a moment', 'dừng một lát'], horn: ['honk the horn', 'bấm còi'], light: ['turn on the lights', 'bật đèn'] };
for (const q of REQ) item('yeucau', 'req.' + q.id, RI[q.id][0], RI[q.id][1], q.en[1], q.vi[1]);

// ---------- Khách ----------
// t: câu chuyện phiếm. a[0] luôn là đáp án hay; game tự xáo trộn khi hiện ra
const PX = {
  emma: {
    name: 'Emma', from: 'Úc', job: 'du khách lần đầu tới Việt Nam', col: '#ff8a5c', voice: 'airy', rate: .9, need: 0, trait: 'Nói chậm, hay ngắm cảnh', hi: ["Hi there! I'm Emma. Nice to meet you!", 'Chào bạn! Tôi là Emma. Rất vui được gặp bạn!'],
    dest: [['Can you take me to the {x}, please?', 'Bạn chở tôi tới {v} được không?']], bye: ['Thank you so much! That was fun!', 'Cảm ơn bạn nhiều! Vui quá!'],
    t: [
      { id: 'howlong', q: ['How long have you lived here?', 'Bạn sống ở đây bao lâu rồi?'], a: [['I have lived here for ten years.', 'Tôi sống ở đây mười năm rồi.'], ['I will live here yesterday.', 'Hôm qua tôi sẽ sống ở đây.'], ['It takes ten minutes.', 'Mất mười phút.']], r: ['Wow, you must know every street!', 'Chà, chắc bạn thuộc hết đường rồi!'], why: '"How long have you...?" hỏi khoảng thời gian tới bây giờ, trả lời bằng "for + số năm".' },
      { id: 'weather', q: ['Is it always this hot?', 'Trời lúc nào cũng nóng vậy hả?'], a: [['Usually, but it rains a lot in summer.', 'Thường là vậy, nhưng mùa hè mưa nhiều.'], ['No, I am not hot, thanks.', 'Không, tôi không nóng, cảm ơn.'], ['Yes, very spicy.', 'Ừ, cay lắm.']], r: ['I should buy a hat, then.', 'Vậy tôi nên mua cái nón.'], why: '"Hot" ở đây là thời tiết nóng, không phải cay.' },
      { id: 'photo', q: ['What should I see in this city?', 'Tôi nên xem gì ở thành phố này?'], a: [['You should visit the old market.', 'Bạn nên ghé khu chợ cũ.'], ['I saw a film last night.', 'Tối qua tôi xem phim.'], ['I should go home now.', 'Giờ tôi nên về nhà.']], r: ['Great tip! I love markets.', 'Gợi ý hay quá! Tôi mê chợ lắm.'], why: '"You should visit..." là cách gợi ý địa điểm cho người khác.' },
      { id: 'thanks', q: ['You are a very good driver!', 'Bạn chạy xe giỏi ghê!'], a: [['Thank you! That is very kind.', 'Cảm ơn! Bạn tử tế quá.'], ['Yes, you are.', 'Ừ, bạn giỏi thật.'], ['Never mind, sorry.', 'Thôi bỏ đi, xin lỗi.']], r: ['I mean it! I feel safe.', 'Tôi nói thật mà! Tôi thấy an toàn.'], why: 'Được khen thì đáp "Thank you! That is very kind."' }
    ]
  },
  brown: {
    name: 'Mr. Brown', from: 'Anh', job: 'thầy giáo về hưu, đi du lịch một mình', col: '#8fb8a4', voice: 'rounded', rate: .92, need: 3, trait: 'Lịch sự, thích câu đầy đủ', hi: ['Good day. Are you free at the moment?', 'Xin chào. Lúc này bạn có rảnh không?'],
    dest: [["I'd like to go to the {x}, please.", 'Tôi muốn tới {v}, làm phiền bạn.']], bye: ['Splendid. You have been very helpful.', 'Tuyệt vời. Bạn đã giúp tôi rất nhiều.'],
    t: [
      { id: 'mind', q: ['Can I open my umbrella?', 'Tôi mở dù ra được không?'], a: [["I'm afraid it's not safe on a bike.", 'Tôi e là trên xe máy thì không an toàn.'], ['I opened the shop at eight.', 'Tôi mở tiệm lúc tám giờ.'], ['My umbrella is blue.', 'Dù của tôi màu xanh.']], r: ['Ah, quite right. Safety first.', 'À, đúng lắm. An toàn là trên hết.'], why: '"I\'m afraid..." là cách từ chối lịch sự.' },
      { id: 'job', q: ['What do you like most about your job?', 'Bạn thích gì nhất ở công việc của mình?'], a: [['I enjoy meeting new people.', 'Tôi thích gặp người mới.'], ['I like most rice.', 'Tôi thích nhất cơm.'], ['My job is at seven.', 'Việc của tôi lúc bảy giờ.']], r: ['A wonderful answer. So did I.', 'Câu trả lời thật hay. Tôi ngày xưa cũng vậy.'], why: 'Sau "enjoy" dùng động từ thêm -ing: enjoy meeting.' },
      { id: 'fam', q: ['Do you have any brothers or sisters?', 'Bạn có anh chị em gì không?'], a: [['Yes, I have an older sister.', 'Có, tôi có một chị gái.'], ['Yes, I am a brother.', 'Có, tôi là một người anh.'], ['No, thank you. I am full.', 'Không, cảm ơn. Tôi no rồi.']], r: ['How lovely. I grew up with four brothers!', 'Thích quá. Tôi lớn lên cùng bốn anh em trai!'], why: 'Hỏi "Do you have...?" thì đáp "Yes, I have...".' },
      { id: 'pardon', q: ['Pardon? I did not quite catch that.', 'Sao cơ? Tôi nghe chưa rõ.'], a: [["Sorry, let me say it again.", 'Xin lỗi, để tôi nói lại.'], ['I can catch it for you.', 'Tôi bắt nó giùm bạn được.'], ['You are welcome.', 'Không có chi.']], r: ['Thank you for your patience.', 'Cảm ơn bạn đã kiên nhẫn.'], why: '"I did not catch that" nghĩa là nghe chưa rõ, không phải bắt đồ vật.' }
    ]
  },
  kenji: {
    name: 'Kenji', from: 'Nhật', job: 'nhân viên văn phòng, lúc nào cũng trễ giờ', col: '#6f8fd8', voice: 'buttery', rate: 1.05, need: 7, trait: 'Nói nhanh, luôn vội', hi: ["Hello! Quick, please. I'm late!", 'Chào bạn! Nhanh giúp tôi. Tôi trễ rồi!'],
    dest: [['The {x}, please. I have ten minutes!', 'Tới {v} giúp tôi. Tôi còn mười phút!']], bye: ['On time! You saved my day!', 'Kịp giờ! Bạn cứu tôi rồi!'],
    t: [
      { id: 'time', q: ['How much longer will it take?', 'Còn bao lâu nữa thì tới?'], a: [['About five more minutes.', 'Khoảng năm phút nữa.'], ['It is five dollars.', 'Năm đô la.'], ['It is very long.', 'Nó dài lắm.']], r: ['Five minutes. OK. I can breathe.', 'Năm phút. Được rồi. Thở được rồi.'], why: '"How much longer" hỏi thời gian còn lại, không hỏi giá tiền.' },
      { id: 'short', q: ['Is there a shortcut?', 'Có đường tắt không?'], a: [['Yes, but the traffic is bad there.', 'Có, nhưng đường đó đang kẹt.'], ['No, I am quite tall.', 'Không, tôi khá cao mà.'], ['Yes, my shirt is short.', 'Có, áo tôi ngắn.']], r: ['OK, stay on this road then.', 'Được, vậy cứ đi đường này.'], why: '"Shortcut" là đường tắt, đi nhanh hơn đường chính.' },
      { id: 'tired', q: ['I only slept three hours last night.', 'Đêm qua tôi ngủ có ba tiếng.'], a: [['Oh no, you must be tired.', 'Trời, chắc bạn mệt lắm.'], ['Congratulations!', 'Chúc mừng!'], ['Good night.', 'Chúc ngủ ngon.']], r: ['I am. I need strong coffee.', 'Mệt thật. Tôi cần cà phê đậm.'], why: '"You must be tired" là cách đoán và tỏ ra thông cảm.' },
      { id: 'pay', q: ['Can I pay by card?', 'Tôi trả bằng thẻ được không?'], a: [["Sorry, I only take cash.", 'Xin lỗi, tôi chỉ nhận tiền mặt.'], ['Yes, I play cards.', 'Có, tôi chơi bài.'], ['It is on the left.', 'Nó ở bên trái.']], r: ['No problem. I have some cash.', 'Không sao. Tôi có tiền mặt.'], why: '"Pay by card" là trả bằng thẻ. "Cash" là tiền mặt.' }
    ]
  },
  sofia: {
    name: 'Sofia', from: 'Mexico', job: 'blogger ẩm thực, hay đổi ý', col: '#2fa877', voice: 'glassy', rate: 1.0, need: 12, trait: 'Mê đồ ăn, thích hỏi giá', hi: ["Hey! I'm so hungry. Let's go, let's go!", 'Này! Tôi đói quá. Đi thôi, đi thôi!'],
    dest: [['Take me to the {x}! No, wait. Yes, the {x}!', 'Chở tôi tới {v}! À khoan. Ừ, đúng rồi, {v}!']], bye: ["Amazing ride! I'm giving you five stars!", 'Chuyến đi tuyệt vời! Tôi cho bạn năm sao!'],
    t: [
      { id: 'food', q: ['What is your favorite street food?', 'Bạn thích món vỉa hè nào nhất?'], a: [['I love grilled pork with rice.', 'Tôi mê cơm với thịt nướng.'], ['My favorite street is here.', 'Con đường tôi thích là ở đây.'], ['I usually eat at seven.', 'Tôi thường ăn lúc bảy giờ.']], r: ['Stop it, now I am even hungrier!', 'Thôi nha, giờ tôi còn đói hơn!'], why: '"Street food" là món ăn vỉa hè, không phải con đường.' },
      { id: 'spicy', q: ['Is it spicy? I cannot eat very spicy food.', 'Có cay không? Tôi không ăn cay nhiều được.'], a: [['Just tell them: no chili, please.', 'Bạn cứ nói với họ: đừng bỏ ớt nhé.'], ['It is thirty degrees.', 'Ba mươi độ.'], ['Yes, very cold.', 'Có, lạnh lắm.']], r: ['No chili, please. Got it!', 'Đừng bỏ ớt. Nhớ rồi!'], why: '"Spicy" là cay. "No chili, please" rất tiện khi gọi món.' },
      { id: 'price', q: ['How much is a bowl of noodles here?', 'Ở đây một tô mì bao nhiêu tiền?'], a: [['Around two dollars.', 'Khoảng hai đô.'], ['Around the corner.', 'Ngay góc đường.'], ['Two bowls, please.', 'Cho hai tô.']], r: ['So cheap! I will have three.', 'Rẻ quá! Tôi ăn ba tô.'], why: '"How much is...?" hỏi giá. "Around" ở đây nghĩa là khoảng chừng.' },
      { id: 'recom', q: ['Can you recommend a good place to eat?', 'Bạn giới thiệu chỗ nào ăn ngon được không?'], a: [['Sure. The restaurant near the park is great.', 'Được chứ. Nhà hàng gần công viên ngon lắm.'], ['No, I ate already.', 'Không, tôi ăn rồi.'], ['You are a good place.', 'Bạn là một chỗ tốt.']], r: ['Adding it to my list!', 'Ghi vào danh sách liền!'], why: '"Recommend" là giới thiệu, đề xuất.' }
    ]
  },
  jack: {
    name: 'Jack', from: 'Mỹ', job: 'dân phượt, hay đùa', col: '#ff7a3a', voice: 'rounded', rate: 1.12, need: 18, trait: 'Nói nhanh, nhiều câu đời thường', hi: ["What's up, boss? Got room for one more?", 'Sao rồi sếp? Còn chỗ cho một người không?'],
    dest: [["I'm heading to the {x}. Let's roll!", 'Tôi đang định tới {v}. Lên đường nào!']], bye: ['You rock, man! Keep the change!', 'Bạn đỉnh lắm! Khỏi thối nhé!'],
    t: [
      { id: 'sup', q: ["Hey, what's up?", 'Này, dạo này sao rồi?'], a: [['Not much, just working. You?', 'Không có gì, làm việc thôi. Còn bạn?'], ['It is up the street.', 'Nó ở phía đầu đường.'], ['I got up at six.', 'Tôi dậy lúc sáu giờ.']], r: ['Living the dream, my friend!', 'Đang sống như mơ, bạn ơi!'], why: '"What\'s up?" là câu chào thân mật, đáp "Not much".' },
      { id: 'hangout', q: ['What do you do for fun around here?', 'Ở đây bạn hay làm gì cho vui?'], a: [['I hang out with friends by the river.', 'Tôi tụ tập với bạn bè ngoài bờ sông.'], ['I go to work by bike.', 'Tôi đi làm bằng xe máy.'], ['It was fun, thanks.', 'Hôm đó vui lắm, cảm ơn.']], r: ['Sweet. Save me a seat!', 'Tuyệt. Chừa tôi một chỗ nhé!'], why: '"Hang out" nghĩa là đi chơi, tụ tập.' },
      { id: 'starving', q: ["I'm starving. I could eat a horse!", 'Tôi đói muốn xỉu. Ăn hết con ngựa cũng được!'], a: [["Ha! Let's find you some food.", 'Ha! Kiếm gì cho bạn ăn thôi.'], ['We do not sell horses.', 'Chúng tôi không bán ngựa.'], ['The horse is hungry too.', 'Con ngựa cũng đói.']], r: ['Now you are talking!', 'Vậy mới đúng ý tôi chứ!'], why: '"I could eat a horse" là nói quá, nghĩa là đói lắm.' },
      { id: 'ripoff', q: ['Fifty bucks for a hat? What a rip-off!', 'Năm mươi đô một cái nón? Chặt chém quá!'], a: [['Yeah, you should bargain next time.', 'Ừ, lần sau bạn nên trả giá.'], ['Yes, rip it off.', 'Ừ, xé nó ra đi.'], ['Nice, very cheap.', 'Hay, rẻ quá.']], r: ['Lesson learned, boss.', 'Rút kinh nghiệm rồi sếp.'], why: '"Rip-off" là giá chặt chém. "Bargain" là trả giá.' }
    ]
  },
  priya: {
    name: 'Priya', from: 'Ấn Độ', job: 'bác sĩ, vừa xong ca đêm', col: '#ff9cc0', voice: 'glassy', rate: .98, need: 30, trait: 'Ân cần, hay hỏi thăm sức khoẻ', hi: ["Good morning! Well, it's morning for me. I'm Priya.", 'Chào buổi sáng! À, với tôi thì là buổi sáng. Tôi là Priya.'],
    dest: [['Could you drop me off at the {x}, please?', 'Bạn thả tôi xuống ở {v} được không?']], bye: ['Thank you. Drink some water and take care!', 'Cảm ơn bạn. Nhớ uống nước và giữ sức khoẻ nhé!'],
    t: [
      { id: 'feel', q: ['You look tired. Are you feeling OK?', 'Trông bạn mệt. Bạn thấy ổn không?'], a: [["I'm fine, thanks. I just need some water.", 'Tôi ổn, cảm ơn. Tôi chỉ cần uống chút nước.'], ['I feel like a hotel.', 'Tôi thấy mình như khách sạn.'], ['You look at the road.', 'Bạn nhìn đường đi.']], r: ['Good. Drink more on hot days.', 'Tốt. Trời nóng thì uống nhiều hơn nhé.'], why: '"Are you feeling OK?" hỏi thăm sức khoẻ. "I\'m fine, thanks." là câu đáp quen dùng.' },
      { id: 'head', q: ['I have a headache. Is there a pharmacy nearby?', 'Tôi bị nhức đầu. Gần đây có nhà thuốc không?'], a: [['Yes, there is one down the street.', 'Có, có một tiệm ở cuối đường.'], ['Yes, I have a big head.', 'Có, đầu tôi to.'], ['No, the pharmacy is not sick.', 'Không, nhà thuốc không bị bệnh.']], r: ["Great. I'll get some medicine later.", 'Hay quá. Lát nữa tôi mua thuốc.'], why: '"Headache" là nhức đầu. "There is one" nghĩa là có một nhà thuốc.' },
      { id: 'shift', q: ['I work nights. What time do you start work?', 'Tôi làm ca đêm. Mấy giờ bạn bắt đầu làm?'], a: [['I usually start at six in the morning.', 'Tôi thường bắt đầu lúc sáu giờ sáng.'], ['I started ten years ago.', 'Tôi bắt đầu mười năm trước.'], ['It is six kilometers.', 'Sáu cây số.']], r: ['Six? That is when I go to bed!', 'Sáu giờ? Đó là lúc tôi đi ngủ!'], why: '"What time do you...?" hỏi giờ giấc hằng ngày, trả lời bằng "at + giờ".' },
      { id: 'safe', q: ['Do you ever have accidents?', 'Bạn có bao giờ gặp tai nạn không?'], a: [['No, never. I always drive carefully.', 'Không, chưa bao giờ. Tôi luôn chạy cẩn thận.'], ['Yes, I want one, please.', 'Có, cho tôi một cái.'], ['It was an accident, sorry.', 'Tôi lỡ tay thôi, xin lỗi.']], r: ['That is what doctors like to hear.', 'Bác sĩ nào cũng thích nghe câu đó.'], why: '"Do you ever...?" nghĩa là có bao giờ. Đáp "never" là chưa bao giờ.' }
    ]
  },
  olu: {
    name: 'Olu', from: 'Nigeria', job: 'huấn luyện viên bóng đá thiếu nhi', col: '#7fc98a', voice: 'buttery', rate: 1.02, need: 50, trait: 'Vui vẻ, câu nào cũng ra bóng đá', hi: ['My friend! Big match today. Are you ready?', 'Bạn ơi! Hôm nay có trận lớn. Sẵn sàng chưa?'],
    dest: [['My team is waiting at the {x}. Go, go, go!', 'Đội của tôi đang đợi ở {v}. Đi, đi, đi!']], bye: ['What a finish! You are my player of the match!', 'Về đích đẹp quá! Bạn là cầu thủ hay nhất trận!'],
    t: [
      { id: 'match', q: ['Did you watch the match last night?', 'Tối qua bạn có xem trận đấu không?'], a: [['Yes, I did. What a great game!', 'Có chứ. Trận đấu hay thật!'], ['My watch is broken.', 'Đồng hồ của tôi hỏng rồi.'], ['Yes, I do every match tomorrow.', 'Có, ngày mai trận nào tôi cũng làm.']], r: ['I shouted so much, I lost my voice!', 'Tôi hét nhiều tới mức khản cả tiếng!'], why: 'Hỏi "Did you...?" thì đáp "Yes, I did". "Watch" ở đây là xem, không phải đồng hồ.' },
      { id: 'team', q: ['Which team do you support?', 'Bạn ủng hộ đội nào?'], a: [['I support the national team.', 'Tôi ủng hộ đội tuyển quốc gia.'], ['There are eleven players.', 'Có mười một cầu thủ.'], ['I support my chair.', 'Tôi đỡ cái ghế của mình.']], r: ['Good choice! We must watch together.', 'Chọn hay đó! Bữa nào phải xem chung.'], why: '"Support a team" là ủng hộ một đội bóng.' },
      { id: 'won', q: ['My kids won three nil yesterday!', 'Hôm qua tụi nhỏ của tôi thắng ba không!'], a: [['Congratulations! You must be proud.', 'Chúc mừng! Chắc bạn tự hào lắm.'], ["I'm sorry to hear that.", 'Tôi rất tiếc khi nghe vậy.'], ['Three kids? So many!', 'Ba đứa con? Nhiều vậy!']], r: ['So proud! I bought everyone ice cream.', 'Tự hào lắm! Tôi mua kem cho cả đội.'], why: '"Three nil" là tỉ số ba không. Nghe tin vui thì nói "Congratulations!".' },
      { id: 'nervous', q: ['My players are nervous. What should I tell them?', 'Cầu thủ của tôi đang hồi hộp. Tôi nên nói gì với tụi nhỏ?'], a: [['Tell them to relax and have fun.', 'Bảo tụi nhỏ thoải mái và chơi cho vui.'], ['Tell them I am hungry.', 'Bảo tụi nhỏ là tôi đói.'], ['They told me yesterday.', 'Hôm qua tụi nhỏ nói với tôi rồi.']], r: ['Relax and have fun. I like that!', 'Thoải mái và chơi vui. Tôi thích câu đó!'], why: '"Tell them to + động từ" là bảo ai làm gì.' }
    ]
  },
  marie: {
    name: 'Marie', from: 'Pháp', job: 'nhiếp ảnh gia, săn ảnh đường phố', col: '#8fc7e8', voice: 'airy', rate: 1.08, need: 70, trait: 'Nhờ vả lịch sự, câu dài', hi: ['Bonjour! Would you mind giving me a ride?', 'Bonjour! Bạn chở tôi một đoạn được không?'],
    dest: [["I was wondering if you could take me to the {x}.", 'Không biết bạn có thể chở tôi tới {v} không.']], bye: ["Perfect! I'll send you the photos.", 'Tuyệt vời! Tôi sẽ gửi ảnh cho bạn.'],
    t: [
      { id: 'favor', q: ['Could you do me a favor?', 'Bạn giúp tôi một việc được không?'], a: [['Of course. What do you need?', 'Được chứ. Bạn cần gì?'], ['My favorite is blue.', 'Tôi thích nhất màu xanh.'], ['Yes, I did it yesterday.', 'Có, hôm qua tôi làm rồi.']], r: ['Please keep the bike steady. Merci!', 'Giữ xe cho vững giúp tôi. Merci!'], why: '"Do me a favor" là giúp tôi một việc, không liên quan tới "favorite".' },
      { id: 'ever', q: ['Have you ever been to France?', 'Bạn từng tới Pháp chưa?'], a: [["Not yet, but I'd love to go one day.", 'Chưa, nhưng tôi rất muốn đi một ngày nào đó.'], ['Yes, I go there tomorrow.', 'Rồi, mai tôi tới đó.'], ['France is ever good.', 'Pháp là từng tốt.']], r: ['Come in spring. It is magical!', 'Tới vào mùa xuân nhé. Đẹp mê hồn!'], why: '"Have you ever been to...?" hỏi đã từng tới đâu chưa. "Not yet" là chưa.' },
      { id: 'sunset', q: ["Where's the best place to watch the sunset?", 'Chỗ nào ngắm hoàng hôn đẹp nhất?'], a: [['By the water. Go there before six.', 'Gần mặt nước. Tới đó trước sáu giờ nhé.'], ['The sun is very hot.', 'Mặt trời nóng lắm.'], ['I watch it on TV.', 'Tôi xem trên ti vi.']], r: ["Before six. I'll be there!", 'Trước sáu giờ. Tôi sẽ có mặt!'], why: '"By the water" là bên bờ nước. "Before six" là trước sáu giờ.' },
      { id: 'picture', q: ['Do you mind if I take your picture?', 'Tôi chụp hình bạn có phiền không?'], a: [['Not at all. Go ahead!', 'Không phiền gì. Bạn chụp đi!'], ['Yes, take it home.', 'Có, đem nó về nhà đi.'], ['I have two pictures.', 'Tôi có hai tấm hình.']], r: ['Lovely smile! That is the cover photo.', 'Nụ cười đẹp quá! Tấm này làm ảnh bìa.'], why: '"Do you mind if...?" hỏi có phiền không, nên muốn đồng ý thì đáp "Not at all".' }
    ]
  }
};
for (const p in PX) for (const t of PX[p].t) item('chuyen', 'talk.' + p + '.' + t.id, t.q[0], t.q[1], t.a[0][0], t.a[0][1]);

// Câu tài xế hay dùng, cho màn Luyện nói: khách nói gì, nghĩa, tài xế đáp gì, nghĩa
const LAI = {
  free: ['Hi! Are you free?', 'Chào! Bạn rảnh không?', 'Yes, where are you going?', 'Vâng, bạn đi đâu?'],
  helmet: ["OK, let's go!", 'Rồi, đi thôi!', 'Please put on your helmet.', 'Bạn đội nón bảo hiểm vào nhé.'],
  hold: ['Is it safe?', 'Có an toàn không?', "Hold on tight, I'll drive slowly.", 'Bám chắc nhé, tôi chạy chậm thôi.'],
  far: ['Is it far?', 'Có xa không?', "It's about ten minutes from here.", 'Khoảng mười phút từ đây.'],
  again: ['Turn left at the pharmacy.', 'Rẽ trái ở nhà thuốc.', 'Sorry, could you say that again?', 'Xin lỗi, bạn nói lại được không?'],
  check: ['Take the second right.', 'Rẽ phải ở ngã thứ hai.', 'Do you mean this street?', 'Ý bạn là đường này hả?'],
  closed: ['Why are we stopping?', 'Sao mình dừng vậy?', 'This road is closed, so I will turn around.', 'Đường này bị chặn nên tôi quay đầu.'],
  rain: ["Oh no, it's raining!", 'Ôi, mưa rồi!', "Don't worry, I have a raincoat for you.", 'Đừng lo, tôi có áo mưa cho bạn.'],
  here: ['Are we there yet?', 'Tới chưa?', "Here we are. It's on your right.", 'Tới rồi. Nó ở bên phải bạn.'],
  price: ['How much is it?', 'Bao nhiêu tiền?', "It's fifty thousand dong.", 'Năm mươi nghìn đồng.'],
  change: ['Here is one hundred.', 'Đây là một trăm.', 'Thank you. Here is your change.', 'Cảm ơn. Tiền thối của bạn đây.'],
  bye: ['Thank you! That was fun.', 'Cảm ơn! Vui thật.', "You're welcome. Have a nice day!", 'Không có chi. Chúc bạn một ngày vui!']
};
for (const k in LAI) item('noi', 'noi.' + k, ...LAI[k]);

// Câu phản ứng ngắn
const RX = {
  good: [['Perfect!', 'Chuẩn luôn!'], ['Nice one!', 'Hay lắm!'], ["That's right!", 'Đúng rồi!'], ['Great, thank you.', 'Tốt lắm, cảm ơn.'], ['Exactly!', 'Chính xác!']],
  wrong: [['Oh, that was the wrong way.', 'Ôi, đi nhầm đường rồi.'], ["Hmm, this isn't the right street.", 'Ừm, đường này không đúng rồi.']],
  wrongS: [['Oops, we needed to go straight.', 'Úi, đáng lẽ mình phải đi thẳng.']],
  wrongM: [['Oops, we missed the turn.', 'Úi, mình lỡ ngã rẽ rồi.']],
  crash: [['Watch out!', 'Coi chừng!'], ['Hey, careful!', 'Này, cẩn thận!'], ['Whoa! Look out!', 'Ối! Nhìn đường kìa!']],
  red: [['That was a red light!', 'Đèn đỏ đó!'], ['Hey, the light is red!', 'Này, đang đèn đỏ mà!']],
  passed: [["We've passed it. Turn around, please.", 'Mình đi qua mất rồi. Quay lại giúp tôi.']],
  nothere: [['Not here. A little further.', 'Chưa phải chỗ này. Tới chút nữa.'], ["This isn't the place.", 'Không phải chỗ này.']],
  huh: [['Hmm? That is a funny answer.', 'Hả? Trả lời gì ngộ vậy.'], ["Sorry, I don't understand.", 'Xin lỗi, tôi không hiểu.']],
  missreq: [['Never mind.', 'Thôi, bỏ qua.']],
  byeMid: [['Thanks for the ride.', 'Cảm ơn chuyến xe nhé.'], ['OK, here we are. Thank you.', 'Rồi, tới nơi. Cảm ơn bạn.']],
  byeBad: [['Well, at least we made it.', 'Thôi thì cũng tới nơi.'], ['That was a rough ride. Goodbye.', 'Chuyến này mệt quá. Tạm biệt.']]
};

// ---------- Sinh câu chỉ đường luôn đúng với bản đồ ----------
const ORD = ['', 'first', 'second', 'third', 'fourth'], ORDV = ['', 'đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'], DV = { left: 'trái', right: 'phải' };
const the = l => 'the ' + l.en;
// route: danh sách nút, k: đang ở cạnh route[k]->route[k+1]. Trả {en,vi,items,type}
function guide(route, k, lv, dest) {
  const last = route.length - 1; let m = k + 1;
  while (m < last && Road.turn(route[m - 1], route[m], route[m + 1]) === 'straight') m++;
  if (m >= last) return finalLine(route, k, lv, dest);
  const t = Road.turn(route[m - 1], route[m], route[m + 1]), a = route[m - 1], n = route[m];
  let ord = 0; for (let i = k + 1; i <= m; i++) if (Road.next(route[i - 1], route[i], t) !== undefined) ord++; for (let i = k + 1; i < m; i++) if (Road.bit(route[i - 1], route[i], t)) ord = 9; // có lối cấm xe ở giữa thì đếm ngã dễ nhầm
  const fr = (x, y) => Road.fronts[ekey(x, y)] || [], out = [], T = t === 'left' ? 'left' : 'right';
  const c = Road.next(a, n, 'straight');
  const nd = f => f.lm !== dest.lm; // không lấy chính nơi đến làm mốc rẽ
  const aft = fr(a, n).filter(nd).filter(f => f.lm.full || Road.along(f, a) > 34).map(f => f.lm), bef = c !== undefined ? fr(n, c).filter(nd).filter(f => f.lm.full || Road.along(f, n) < 30).map(f => f.lm).filter(l => !aft.includes(l)) : [];
  // địa điểm chỉ dùng được nếu nó không xuất hiện sớm hơn trên đoạn đang đi
  const seen = new Set(); for (let i = k + 1; i < m; i++) for (const f of fr(route[i - 1], route[i])) seen.add(f.lm);
  const A = aft.filter(l => !seen.has(l) && !(c !== undefined && fr(n, c).some(f => f.lm === l))), B = bef.filter(l => !seen.has(l) && !fr(a, n).some(f => f.lm === l));
  let li = 0; for (let i = k + 1; i <= m; i++) if (LIGHTS.has(route[i])) li++; const lit = LIGHTS.has(n) && li === 1;
  const turnE = `turn ${T}`, turnV = `rẽ ${DV[T]}`, cap1 = s => s[0].toUpperCase() + s.slice(1);
  if (lv === 1) {
    if (m > k + 1) return goOn(k);
    out.push({ en: `Turn ${T} at the next corner.`, vi: `Rẽ ${DV[T]} ở góc đường tới.`, items: [t, 'corner'], w: 1 }, { en: `Turn ${T}, please.`, vi: `Rẽ ${DV[T]} giúp tôi.`, items: [t], w: 1 }); if (lit) out.push({ en: `Turn ${T} at the traffic lights.`, vi: `Tới đèn giao thông thì ${turnV}.`, items: [t, 'lights'], w: 2 });
  } else {
    for (const l of A) { out.push({ en: `${cap1(turnE)} after ${the(l)}.`, vi: `Qua ${l.vi} thì ${turnV}.`, items: [t, 'after', 'lm.' + l.id], w: 3 }, { en: `Go past ${the(l)}, then ${turnE}.`, vi: `Đi qua khỏi ${l.vi} rồi ${turnV}.`, items: [t, 'past', 'lm.' + l.id], w: 2 }); if (lv > 2 && ord < 4) out.push({ en: `Take the ${ORD[ord]} ${T}, just past ${the(l)}.`, vi: `Rẽ ${DV[T]} ở ngã ${ORDV[ord]}, vừa qua khỏi ${l.vi}.`, items: [t, ORD[ord], 'justpast', 'lm.' + l.id], w: 4 }); }
    for (const l of B) { out.push({ en: `${cap1(turnE)} before ${the(l)}.`, vi: `Rẽ ${DV[T]} trước khi tới ${l.vi}.`, items: [t, 'before', 'lm.' + l.id], w: 3 }); if (lv > 2) out.push({ en: `When you see ${the(l)}, ${turnE} just before it.`, vi: `Khi thấy ${l.vi} thì ${turnV} ngay trước nó.`, items: [t, 'justbefore', 'lm.' + l.id], w: 3 }); }
    if (lit) out.push({ en: `${cap1(turnE)} at the traffic lights.`, vi: `Tới đèn giao thông thì ${turnV}.`, items: [t, 'lights'], w: 2 });
    if (ord < 4) out.push({ en: `Take the ${ord === 1 && m === k + 1 ? 'next' : ORD[ord]} ${T}.`, vi: ord === 1 && m === k + 1 ? `Rẽ ${DV[T]} ở ngã kế tiếp.` : `Rẽ ${DV[T]} ở ngã ${ORDV[ord]}.`, items: [t, ORD[ord]], w: ord > 1 ? 3 : 1 });
    if (lv > 2 && ord > 1 && ord < 4) out.push({ en: `Don't turn yet. Take the ${ORD[ord]} ${T}.`, vi: `Khoan rẽ. Rẽ ${DV[T]} ở ngã ${ORDV[ord]}.`, items: [t, ORD[ord]], w: 2 });
  }
  if (M.cao && m === k + 1) { const h = Road.doc(a, n), tiep = c === undefined ? 0 : Road.doc(n, c); if (h >= 1.5) { out.push({ en: `Go up the hill, then ${turnE}.`, vi: `Lên dốc rồi ${turnV}.`, items: [t, 'uphill'], w: 9 }); if (tiep < .5) out.push({ en: `${cap1(turnE)} at the top of the hill.`, vi: `Lên tới đỉnh dốc thì ${turnV}.`, items: [t, 'top'], w: 9 }); } else if (h <= -1.5) { out.push({ en: `Go down the hill, then ${turnE}.`, vi: `Xuống dốc rồi ${turnV}.`, items: [t, 'downhill'], w: 9 }); if (tiep > -.5) out.push({ en: `${cap1(turnE)} at the bottom of the hill.`, vi: `Xuống tới chân dốc thì ${turnV}.`, items: [t, 'bottom'], w: 9 }); } }
  // cung Huế: rẽ ngay sau cầu hoặc ngay trước cầu
  if (M.cau2) {
    if (Road.qua(a, n)) out.push({ en: `Cross the bridge, then ${turnE}.`, vi: `Qua cầu rồi ${turnV}.`, items: [t, 'cauqua'], w: 14 });
    else if (c !== undefined && Road.qua(n, c)) out.push({ en: `Don't cross the bridge. ${cap1(turnE)} just before it.`, vi: `Đừng qua cầu. ${viTruoc(turnV)} ngay trước cầu.`, items: [t, 'cautruoc'], w: 14 });
  }
  if (!out.length) return goOn(k); // xa quá, chưa có mốc nào để tả
  let s = 0; for (const o of out) { o.w *= 1 + Math.max(...o.items.map(i => weak(i))); s += o.w; } let r = Math.random() * s, o = out[0]; for (const q of out) { if ((r -= q.w) <= 0) { o = q; break; } }
  // cung Hội An và Huế: dặn luôn hai ngã rẽ liền nhau, người chơi phải nhớ vế sau
  if (M.b2 && lv > 1 && m + 2 <= last && Math.random() < .65) { const t2 = Road.turn(route[m], route[m + 1], route[m + 2]); if (t2 === 'left' || t2 === 'right') { const e2 = `, and then turn ${t2} at the next corner.`; return { ...o, en: o.en.replace(/\.$/, e2), vi: o.vi.replace(/\.$/, `, rồi rẽ ${DV[t2]} ở góc đường tới.`), type: 'turn', t, m, two: { t: t2, e: e2 } }; } }
  return { ...o, type: 'turn', t, m };
}
const viTruoc = s => s[0].toUpperCase() + s.slice(1);
const goOn = k => ({ ...pick([{ en: 'Go straight.', vi: 'Đi thẳng.' }, { en: 'Keep going straight.', vi: 'Cứ đi thẳng tiếp.' }]), items: ['straight'], type: 'straight', m: k + 1 });
// địa điểm nằm ngay bên kia đường so với mặt tiền f
function doiDien(f) { const o = (Road.fronts[ekey(f.a, f.b)] || []).find(q => q.lm !== f.lm && Math.hypot(q.x - f.x, q.z - f.z) < (q.lm.full || f.lm.full ? 27 : 16) && (q.side !== f.side)); return o && o.lm; }
function finalLine(route, k, lv, dest) {
  const last = route.length - 1, a = route[last - 1], b = route[last], f = dest.f, l = f.lm, sd = Road.sideOf(f, a, b), far = last - 1 > k, dd = M.cau2 && lv > 1 && doiDien(f), S1 = dd ? `It's across from ${the(dd)}.` : `It's on the ${sd}.`, S1v = `${viTruoc(l.vi)} ${dd ? `đối diện ${dd.vi}` : `ở bên ${DV[sd]}`}.`, on = dd ? 'across' : sd === 'left' ? 'onleft' : 'onright', L = 'lm.' + l.id;
  if (far && lv === 1) return { en: 'Go straight.', vi: 'Đi thẳng.', items: ['straight'], type: 'straight', m: last - 1 };
  const pre = far ? ['Go straight. ', 'Đi thẳng. '] : ['', ''];
  if (dest.kind === 'past') return { en: `${pre[0]}Stop just past ${the(l)}.`, vi: `${pre[1]}Dừng lại khi vừa qua khỏi ${l.vi}.`, items: ['justpast', L], type: 'stop', m: last };
  if (dest.kind === 'before') return { en: `${pre[0]}Pull over just before ${the(l)}.`, vi: `${pre[1]}Tấp vào ngay trước khi tới ${l.vi}.`, items: ['justbefore', 'pull', L], type: 'stop', m: last };
  if (lv === 1) return { en: `Stop at ${the(l)}, please. ${S1}`, vi: `Dừng ở ${l.vi} giúp tôi. ${S1v}`, items: [L, on], type: 'stop', m: last };
  return { ...pick([{ en: `${pre[0]}Pull over in front of ${the(l)}. ${S1}`, vi: `${pre[1]}Tấp vào trước ${l.vi}. ${S1v}`, items: ['pull', 'front', L, on] }, { en: `${pre[0]}You'll see ${the(l)} on the ${sd}. Stop there, please.`, vi: `${pre[1]}Bạn sẽ thấy ${l.vi} bên ${DV[sd]}. Dừng ở đó nhé.`, items: [L, sd === 'left' ? 'onleft' : 'onright'] }]), type: 'stop', m: last };
}

// ---------- Lưu tiến độ và ôn lại theo khoảng cách ----------
const KEY = 'xeom-english-1';
const laO = o => !!o && typeof o === 'object' && !Array.isArray(o);
// ngày theo giờ máy, dạng 2026-12-26
const homNay = (t = Date.now()) => { const d = new Date(t), h = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${h(d.getMonth() + 1)}-${h(d.getDate())}`; };
function ngayMoi() { const n = homNay(); if (Save.d.ngay.d !== n) Save.d.ngay = { d: n, cuoc: 0, mini: 0, on: 0, tu: 0 }; return Save.d.ngay; }
const Save = {
  d: { v: 1, t: 0, money: 0, stars: 0, rides: 0, it: {}, own: ['bike.cam', 'hel.do', 'horn.bip'], use: { bike: 'bike.cam', hel: 'hel.do', horn: 'horn.bip' }, set: { q: 'cao', nhac: .5, tieng: .9, sub: 1, time: 'sang', wx: 'nang', den: 'vang', map: 'kenh', rate: 1, fps: 0, tu: 1, kieu: 'tu', noi: 1, mic: 0, tumoi: 8 }, best: {}, seen: 0, bang: 0, thiAt: -1, tay: 0, bt: {}, mini: {}, ngay: { d: '', cuoc: 0, mini: 0, on: 0, tu: 0 }, chuoi: null, sap: 0, gap: {}, thu: null, thuKq: [] },
  load() { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) this.merge(s); } catch { } },
  merge(s) { if (!s || typeof s !== 'object') return; const b = this.d; this.d = { ...b, ...s, use: { ...b.use, ...s.use }, set: { ...b.set, ...s.set }, it: s.it || {}, own: Array.isArray(s.own) ? s.own : b.own, best: s.best || {}, bt: s.bt || {}, mini: laO(s.mini) ? s.mini : {}, gap: laO(s.gap) ? s.gap : {}, ngay: { ...b.ngay, ...(laO(s.ngay) ? s.ngay : {}) } }; },
  put() { this.d.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { } clearTimeout(this.tm); this.tm = setTimeout(() => this.cloud(), 1500); },
  // lưu lên artifact để đổi máy vẫn còn; không có thì chỉ lưu trong trình duyệt
  async init() { try { const c = window.claude; if (!c?.use) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); const id = db && user && await user.id(); if (!id) return; const doc = db.collection('data/users/' + id).doc('xeom'), s = await doc.get(); if (s.metadata?.fromCache && !s.exists) return; this.doc = doc; const v = s.exists && s.data(); if (v && v.json) { const o = JSON.parse(v.json); if (o.t > this.d.t) { this.merge(o); return true; } } } catch (e) { this.doc = null; } },
  async cloud() { if (!this.doc || this.busy) return; this.busy = 1; try { await this.doc.set({ json: JSON.stringify(this.d), t: this.d.t }); this.loiLuu = false; } catch { this.loiLuu = true; } this.busy = 0; }
};
// mức thuộc 0..5; trả độ yếu 0..3 để câu yếu được chọn thường hơn
function weak(id) { const q = Save.d.it[id]; if (!q) return 1; const due = [0, .2, 1, 3, 7, 16][q.l] * 864e5, late = Date.now() - q.t > due; return (5 - q.l) / 5 * 2 + (q.miss ? 1 : 0) + (late ? .6 : 0); }
const onTap = id => { const q = Save.d.it[id]; return !!q && !!ITEMS[id] && (q.miss > 0 || (q.l < 5 && Date.now() - q.t > [0, .2, 1, 3, 7, 16][q.l] * 864e5 && q.l > 0)); };
function learn(id, ok, clean) { if (!ITEMS[id]) return; const q = Save.d.it[id] || (Save.d.it[id] = { l: 0, n: 0, t: 0, miss: 0 }); const nay = homNay(); if (q.d === undefined) { q.d = q.l > 0 ? 1 : 0; q.dd = q.l > 0 ? homNay(q.t) : ''; } if (q.dd?.length > 10) q.dd = homNay(Date.parse(q.dd)); // bản lưu cũ ghi ngày kiểu dài
  q.n++; q.t = Date.now(); if (ok && clean && q.dd !== nay) { q.d++; q.dd = nay; } if (ok) { if (clean) q.l = Math.min(5, q.l + 1); else q.l = Math.max(1, q.l); q.miss = 0; } else { q.l = Math.max(0, q.l - 1); q.miss = 1; } }

// ---------- Chọn lộ trình: đủ ngã rẽ, có đoạn thẳng để trò chuyện ----------
function makeRoute(lv) {
  const want = { 1: [6, 9, 2, 3], 2: [7, 10, 3, 4], 3: [8, 11, 3, 5] }[lv].map((v, i) => i < 2 && M.n ? v + 1 : v), fs = Object.values(LM).flatMap(l => l.f.map(f => f)); let best = null, bs = -1;
  const cau = M.cau2 && Math.random() < .45; // gần nửa số cuốc có ngã rẽ ngay sau cầu
  for (let q = 0; q < 900; q++) {
    const f = pick(fs), [e, b] = Math.random() < .5 ? [f.a, f.b] : [f.b, f.a], p = Road.along(f, e); if (p < 31) continue;
    const kind = lv > 2 && !f.lm.full && p < 48 && p > 36 ? pick(['at', 'past', 'before']) : 'at'; const R = [b, e]; const len = want[0] + Math.random() * (want[1] - want[0] + 1) | 0; const used = new Set([ekey(b, e)]);
    while (R.length <= len) { const n = R[R.length - 1], pr = R[R.length - 2], o = Road.adj[n].filter(c => c !== pr && !R.includes(c)); if (!o.length) break; const st = o.filter(c => Road.turn(pr, n, c) === 'straight'); R.push(st.length && Math.random() < .5 ? st[0] : pick(o)); }
    if (R.length <= len) continue; R.reverse(); let t = 0, s = 0, lm = 0; for (let i = 1; i < R.length - 1; i++) { if (Road.turn(R[i - 1], R[i], R[i + 1]) === 'straight') s++; else { t++; if ((Road.fronts[ekey(R[i - 1], R[i])] || []).length) lm++; else if (cau && Road.qua(R[i - 1], R[i])) lm += 3; } }
    if (t < want[2] || t > want[3] || s < 3) continue; { let qua = false; for (let i = 0; i < R.length - 2; i++) if ((Road.fronts[ekey(R[i], R[i + 1])] || []).some(x => x.lm === f.lm)) { qua = true; break; } if (qua) continue; } const sc = lm + weak('lm.' + f.lm.id) + Math.random() * 1.5; if (sc > bs) { bs = sc; best = { nodes: R, dest: { f, kind, lm: f.lm } }; }
  }
  return best;
}
function pathTo(a, b, f, av = true) { // tìm đường lại: đang ở cạnh a->b, tới mặt tiền f, không quay đầu
  const Q = [[a, b]], from = { [a + '_' + b]: null }; while (Q.length) { const [x, y] = Q.shift(); if ((x === f.a && y === f.b) || (x === f.b && y === f.a)) if (Road.along(f, x) > 26 && !(x === a && y === b)) { const R = [y]; let c = x + '_' + y; while (c) { R.push(+c.split('_')[0]); c = from[c]; } return R.reverse(); } const o = Road.adj[y].filter(c => c !== x); for (const c of o) { const k = y + '_' + c; if (av && (Road.fronts[ekey(y, c)] || []).some(x => x.lm === f.lm) && !(ekey(y, c) === ekey(f.a, f.b) && Road.along(f, y) > 26)) continue; if (!(k in from)) { from[k] = x + '_' + y; Q.push([y, c]); } } } return av ? pathTo(a, b, f, false) : null;
}
