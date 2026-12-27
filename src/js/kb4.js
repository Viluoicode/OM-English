// kb4.js: kịch bản giai đoạn 4 cho các mini game. Cách ghi hội thoại rẽ nhánh: xem đầu mg-suco.js
'use strict';
// ---------- Xử lý sự cố: nút cuối cùng luôn là câu chốt ----------
sc('xe-xep-lop', 'jack', 'Xe bị xẹp lốp giữa đường', `
a: Why have we stopped? Is something wrong? | Sao mình dừng vậy? Có chuyện gì à?
1 > b: I'm sorry, we've got a flat tire. It'll take about ten minutes to fix. | Xin lỗi, xe bị xẹp lốp. Sửa mất khoảng mười phút.
.5 > b: The tire is flat. | Lốp xẹp rồi.
0 > x: Get off. The bike is dead. | Xuống đi. Xe chết rồi.
x: Excuse me? You can't just leave me here! | Gì cơ? Bạn không thể bỏ tôi ở đây!
1 > b: You're right, I'm sorry. I'll sort this out right away. | Bạn nói đúng, xin lỗi. Tôi lo ngay đây.
.5 > b: OK, OK. Wait here. | Rồi, rồi. Đợi đây.
0 > b: It isn't my fault. | Đâu phải lỗi tôi.
b: I have a meeting in half an hour. What are my options? | Nửa tiếng nữa tôi có họp. Tôi có những cách nào?
1 > c: You could wait at that cafe, or I can call another driver for you. | Bạn có thể đợi ở quán kia, hoặc tôi gọi tài xế khác cho bạn.
.5 > c: Maybe you can wait. | Chắc bạn đợi được.
0 > c: Meetings are always late anyway. | Họp nào chẳng trễ.
c: I'll take another driver, then. What about the fare? | Vậy tôi đi xe khác. Còn tiền xe thì sao?
1 > .: You don't have to pay for this part. Sorry again for the trouble. | Đoạn này bạn không phải trả. Xin lỗi lần nữa vì phiền bạn.
.5 > .: Pay half, please. | Trả một nửa nhé.
0 > .: You must pay for everything. | Bạn phải trả hết.`);
sc('quen-dien-thoai', 'emma', 'Khách quên điện thoại', `
a: Hello? I think I left my phone on your bike! | Alô? Hình như tôi để quên điện thoại trên xe bạn!
1 > b: Don't worry, I've found it. It's safe with me. | Đừng lo, tôi tìm thấy rồi. Tôi đang giữ.
.5 > b: Yes, there is a phone here. | Ừ, có cái điện thoại ở đây.
0 > x: You should be more careful with your things. | Bạn nên cẩn thận đồ đạc hơn chứ.
x: I know, but I really need it. Have you got it or not? | Tôi biết, nhưng tôi cần nó lắm. Bạn có giữ không?
1 > b: Yes, I have. Sorry, I didn't mean to be rude. | Có. Xin lỗi, tôi không cố ý bất lịch sự.
.5 > b: Yes, I have it. | Có, tôi giữ.
0 > b: Maybe. Guess. | Chắc vậy. Đoán xem.
b: Thank goodness! How can I get it back? | May quá! Làm sao tôi lấy lại được?
1 > c: I could bring it to your hotel. Would six o'clock suit you? | Tôi có thể mang tới khách sạn. Sáu giờ được không?
.5 > c: Come to my house. | Tới nhà tôi đi.
0 > c: You can buy a new one. | Bạn mua cái mới đi.
c: Six is perfect. Let me pay you for the extra trip. | Sáu giờ tuyệt lắm. Để tôi trả tiền chuyến thêm.
1 > .: That's very kind, but there's no need. I'm passing by anyway. | Bạn tốt quá, nhưng không cần đâu. Tôi cũng tiện đường.
.5 > .: OK, if you want. | Được, nếu bạn muốn.
0 > .: Yes, one million, please. | Vâng, một triệu nhé.`);
sc('tinh-nham-tien', 'brown', 'Tính nhầm tiền', `
a: Hold on. You said fifty thousand, but you've charged me eighty. | Khoan đã. Bạn nói năm mươi nghìn mà lại tính tám mươi.
1 > b: Let me check. You're right, that was my mistake. | Để tôi xem lại. Ông đúng, tôi nhầm.
.5 > b: Oh. Really? | Ồ. Thật hả?
0 > x: No, you heard it wrong. | Không, ông nghe nhầm.
x: I wrote it down before we left. Look, fifty thousand. | Tôi ghi lại trước khi đi. Xem này, năm mươi nghìn.
1 > b: I see. I apologize, I should have checked first. | Tôi hiểu rồi. Xin lỗi, đáng ra tôi nên xem trước.
.5 > b: OK, you win. | Thôi, ông thắng.
0 > b: Your handwriting is bad. | Chữ ông xấu quá.
b: So what are you going to do about it? | Vậy bạn định xử lý sao?
1 > c: I'll give you back thirty thousand right now. | Tôi trả lại ông ba mươi nghìn ngay.
.5 > c: I will give some money. | Tôi sẽ đưa chút tiền.
0 > c: Next time will be cheaper. | Lần sau sẽ rẻ hơn.
c: Thank you. It's not about the money, you know. | Cảm ơn. Bạn biết đó, không phải chuyện tiền.
1 > .: I understand. It's about trust, and it won't happen again. | Tôi hiểu. Đó là chuyện tin nhau, và sẽ không có lần sau.
.5 > .: OK, sorry. | Dạ, xin lỗi.
0 > .: Then give it back to me. | Vậy đưa lại tiền cho tôi.`);
sc('tre-chuyen-bay', 'sofia', 'Sắp trễ chuyến bay', `
a: This traffic is terrible! If we don't move, I'll miss my flight! | Kẹt xe kinh khủng! Không nhúc nhích là tôi trễ chuyến bay!
1 > b: I understand. What time does your flight leave? | Tôi hiểu. Chuyến bay của bạn mấy giờ?
.5 > b: Please relax. | Bạn bình tĩnh đi.
0 > x: You should have left home earlier. | Đáng ra bạn nên đi sớm hơn.
x: That doesn't help me at all right now! | Lúc này nói vậy có giúp gì đâu!
1 > b: Sorry, you're right. Let's find a way. When does it leave? | Xin lỗi, bạn đúng. Mình tìm cách nhé. Mấy giờ bay?
.5 > b: OK. When is it? | Rồi. Mấy giờ?
0 > b: It's true, though. | Nhưng đúng mà.
b: At seven! Can you drive on the pavement? | Bảy giờ! Bạn chạy lên vỉa hè được không?
1 > c: That isn't safe, but I know a shortcut that avoids this road. | Vậy không an toàn, nhưng tôi biết đường tắt tránh đoạn này.
.5 > c: No, I can't do that. | Không, tôi không làm vậy được.
0 > c: Sure, hold on tight! | Được, bám chặt nhé!
c: OK, I trust you. Is there anything I can do? | Được, tôi tin bạn. Tôi làm được gì không?
1 > .: Yes, check in on your phone now, so you can save time there. | Có, làm thủ tục trên điện thoại ngay để đỡ mất thời gian.
.5 > .: Have your passport ready. | Chuẩn bị sẵn hộ chiếu.
0 > .: Yes, stop talking. | Có, đừng nói nữa.`);
sc('khach-noi-nong', 'kenji', 'Khách nổi nóng vì đợi lâu', `
a: I've been waiting for twenty-five minutes! | Tôi đợi hai mươi lăm phút rồi!
1 > b: I'm really sorry for keeping you waiting. A road was closed. | Tôi rất xin lỗi đã để bạn đợi. Có một đường bị chặn.
.5 > b: Sorry. Traffic. | Xin lỗi. Kẹt xe.
0 > x: It was only twenty. | Mới có hai mươi phút.
x: Only? Do you think my time is worth nothing? | Mới? Bạn nghĩ thời gian của tôi vô giá trị à?
1 > b: Not at all. I should have called you, and I'm sorry. | Không hề. Đáng ra tôi phải gọi bạn, tôi xin lỗi.
.5 > b: No, no. Sorry. | Không, không. Xin lỗi.
0 > b: You could have walked. | Bạn đi bộ cũng được mà.
b: You could at least have sent me a message. | Ít nhất bạn cũng nên nhắn tôi một tin.
1 > c: You're right. I'll let you know straight away next time. | Bạn nói đúng. Lần sau tôi sẽ báo ngay.
.5 > c: I was driving. | Lúc đó tôi đang lái.
0 > c: You could have sent one too. | Bạn cũng nhắn được mà.
c: Fine. My dinner starts at eight. Will we make it? | Thôi được. Tám giờ tôi ăn tối. Kịp không?
1 > .: Yes, we should get there ten minutes early if we go now. | Kịp, đi ngay thì mình tới sớm mười phút.
.5 > .: I think so. | Tôi nghĩ vậy.
0 > .: Dinner is bad for you anyway. | Ăn tối cũng đâu tốt.`);
sc('nham-dia-chi', 'priya', 'Tới nhầm địa chỉ', `
a: This isn't my friend's house. Where are we? | Đây đâu phải nhà bạn tôi. Mình đang ở đâu?
1 > b: I'm sorry. Could you show me the address again, please? | Xin lỗi. Bạn cho tôi xem lại địa chỉ được không?
.5 > b: This is the address. | Địa chỉ ở đây mà.
0 > x: Your friend must have moved. | Chắc bạn của bạn dọn đi rồi.
x: She called me from there an hour ago! | Cô ấy vừa gọi tôi từ đó một tiếng trước!
1 > b: Then the mistake is mine. May I look at the address? | Vậy là lỗi tôi. Tôi xem địa chỉ được không?
.5 > b: Then show me. | Vậy đưa tôi xem.
0 > b: Call her and complain. | Gọi cô ấy mà than.
b: It says 15 New Street, not 50. | Ghi là 15 đường Mới, không phải 50.
1 > c: I see, I misheard you. It's only five minutes from here. | À, tôi nghe nhầm. Từ đây chỉ năm phút thôi.
.5 > c: Fifteen and fifty sound the same. | Mười lăm và năm mươi nghe giống nhau.
0 > c: You can walk there. | Bạn đi bộ tới đó đi.
c: That's fine. Will it cost me more? | Không sao. Tôi có phải trả thêm không?
1 > .: Of course not. The extra distance is on me. | Dĩ nhiên không. Đoạn thêm tôi chịu.
.5 > .: No. | Không.
0 > .: Yes, twice as much. | Có, gấp đôi.`);
sc('troi-mua-to', 'marie', 'Mưa lớn bất ngờ', `
a: It's pouring! My camera is going to get wet! | Mưa như trút! Máy ảnh của tôi ướt mất!
1 > b: Let's stop under that roof, and I'll give you a plastic bag for it. | Mình tấp vào mái hiên kia, tôi đưa bạn túi ni lông bọc máy.
.5 > b: Put it under your shirt. | Nhét vào trong áo đi.
0 > x: Cameras like water. | Máy ảnh thích nước mà.
x: This isn't funny. It cost me three months' salary! | Không vui đâu. Nó bằng ba tháng lương của tôi!
1 > b: I'm sorry. Let me pull over and find something to cover it. | Xin lỗi. Để tôi tấp vào và tìm gì che máy.
.5 > b: OK, I will stop. | Rồi, tôi dừng.
0 > b: Then buy a cheaper one. | Vậy mua cái rẻ hơn đi.
b: Thank you. How long do you think it will last? | Cảm ơn. Bạn nghĩ mưa bao lâu?
1 > c: Rain like this usually stops within half an hour. | Mưa kiểu này thường nửa tiếng là tạnh.
.5 > c: Not long. | Không lâu.
0 > c: Until next month. | Tới tháng sau.
c: Should we wait, or should we keep going? | Mình nên đợi hay đi tiếp?
1 > .: I'd rather wait, because the roads flood quickly here. | Tôi nghĩ nên đợi, vì đường ở đây ngập nhanh lắm.
.5 > .: We wait. | Mình đợi.
0 > .: Let's go faster than the rain. | Mình chạy nhanh hơn mưa đi.`);
sc('khach-bi-say-xe', 'olu', 'Khách thấy không khoẻ', `
a: Sorry, I don't feel very well. | Xin lỗi, tôi thấy không khoẻ lắm.
1 > b: I'll pull over now. Would you like some water? | Tôi tấp vào ngay. Bạn uống chút nước nhé?
.5 > b: Do you want to stop? | Bạn muốn dừng không?
0 > x: We're nearly there. Just hold on. | Sắp tới rồi. Ráng đi.
x: No, please, I really have to stop. | Không, làm ơn, tôi phải dừng thật.
1 > b: Of course. I'm sorry, I didn't realize it was that bad. | Dĩ nhiên. Xin lỗi, tôi không biết bạn mệt vậy.
.5 > b: OK, stopping now. | Rồi, dừng đây.
0 > b: One more kilometer. | Thêm một cây số nữa.
b: Thanks. I feel dizzy, and I haven't eaten all day. | Cảm ơn. Tôi chóng mặt, cả ngày chưa ăn gì.
1 > c: That could be the reason. Sit in the shade, and I'll get you something. | Có thể vì vậy đó. Bạn ngồi chỗ mát, tôi mua gì cho bạn ăn.
.5 > c: You should eat. | Bạn nên ăn.
0 > c: I ate two bowls of pho. | Tôi ăn hai tô phở rồi.
c: You're very kind. What if I don't feel better? | Bạn tốt quá. Nếu tôi không đỡ thì sao?
1 > .: If you still feel dizzy in ten minutes, I'll take you to a clinic. | Nếu mười phút nữa vẫn chóng mặt, tôi đưa bạn tới phòng khám.
.5 > .: Then we go to the hospital. | Vậy thì đi bệnh viện.
0 > .: Then you can pay me now. | Vậy trả tiền tôi luôn đi.`);
sc('do-xang', 'jack', 'Hết xăng giữa đường', `
a: The engine just stopped. Are we out of fuel? | Máy tắt rồi. Mình hết xăng hả?
1 > b: I'm afraid so. I should have filled up this morning. | Tiếc là đúng vậy. Đáng ra sáng nay tôi phải đổ xăng.
.5 > b: Yes, no fuel. | Ừ, hết xăng.
0 > x: No, the bike is just resting. | Không, xe nghỉ chút thôi.
x: Come on, I can see the needle. It's on empty. | Thôi nào, tôi thấy kim rồi. Nó chỉ số không.
1 > b: You've caught me. I'm sorry, we have run out. | Bị bạn bắt gặp rồi. Xin lỗi, hết xăng thật.
.5 > b: OK, it's empty. | Ừ, hết rồi.
0 > b: The needle is broken. | Cái kim hỏng.
b: Is there a gas station nearby? | Gần đây có cây xăng không?
1 > c: There's one about three hundred meters away. I'll push the bike there. | Có một cây cách khoảng ba trăm mét. Tôi đẩy xe tới đó.
.5 > c: Yes, over there. | Có, đằng kia.
0 > c: Can you push? | Bạn đẩy được không?
c: I'll walk with you. It's a nice evening. | Tôi đi bộ cùng bạn. Tối nay trời đẹp mà.
1 > .: Thanks for being so understanding. Let me take off ten thousand. | Cảm ơn bạn đã thông cảm. Để tôi bớt mười nghìn.
.5 > .: Thank you. | Cảm ơn.
0 > .: Walking costs extra. | Đi bộ tính thêm tiền.`);
sc('mat-vi', 'brown', 'Khách không tìm thấy ví', `
a: My wallet! It was in my pocket when we left! | Ví của tôi! Lúc đi nó còn trong túi mà!
1 > b: Let's stay calm and check your bag first. | Mình bình tĩnh, xem trong túi xách trước nhé.
.5 > b: Look again. | Tìm lại đi.
0 > x: So how are you going to pay me? | Vậy ông trả tiền tôi sao đây?
x: Is that really all you care about? | Bạn chỉ quan tâm vậy thôi sao?
1 > b: No, I'm sorry. Let's look for it together. | Không, tôi xin lỗi. Mình cùng tìm nhé.
.5 > b: No. Let's look. | Không. Tìm đi.
0 > b: Yes, mostly. | Ừ, chủ yếu vậy.
b: It's not in my bag. I last used it at the coffee shop. | Không có trong túi. Lần cuối tôi dùng là ở quán cà phê.
1 > c: Then you might have left it there. Do you have their number? | Vậy có thể ông để quên ở đó. Ông có số của quán không?
.5 > c: Let's go back. | Mình quay lại đi.
0 > c: Somebody must have stolen it. | Chắc chắn có người lấy trộm rồi.
c: They've found it! Can we go back and get it? | Họ tìm thấy rồi! Mình quay lại lấy được không?
1 > .: Of course. I'm glad it's turned up. | Dĩ nhiên. Tôi mừng vì tìm được ví.
.5 > .: OK, let's go. | Được, đi thôi.
0 > .: Only if you hurry. | Chỉ khi ông nhanh lên.`);
sc('va-quet-nhe', 'emma', 'Quẹt nhẹ vào khách đi bộ', `
a: Ouch! Your bike just hit my suitcase! | Ui! Xe bạn vừa đụng va li của tôi!
1 > b: I'm so sorry! Are you hurt? | Tôi xin lỗi! Bạn có bị thương không?
.5 > b: Sorry! | Xin lỗi!
0 > x: Why was it in the road? | Sao nó lại nằm giữa đường?
x: It was on the pavement, and so was I! | Nó ở trên vỉa hè, tôi cũng vậy!
1 > b: You're right, it was my fault. Are you all right? | Bạn đúng, lỗi của tôi. Bạn ổn chứ?
.5 > b: Oh, OK. Sorry. | À, ừ. Xin lỗi.
0 > b: The pavement is too small. | Tại vỉa hè nhỏ quá.
b: I'm fine, but one of the wheels has come off. | Tôi không sao, nhưng một bánh xe bị rớt ra.
1 > c: I'll pay for the repair. There's a bag shop around the corner. | Tôi sẽ trả tiền sửa. Có tiệm túi xách ngay góc đường.
.5 > c: Can you fix it? | Bạn sửa được không?
0 > c: It still has three wheels. | Còn ba bánh mà.
c: That would be great. Can you take me there? | Vậy thì tốt quá. Bạn chở tôi tới đó được không?
1 > .: Sure, and after that I'll take you to your hotel for free. | Được, sau đó tôi chở bạn về khách sạn miễn phí.
.5 > .: Yes, get on. | Được, lên xe.
0 > .: It's quicker if you walk. | Bạn đi bộ nhanh hơn.`);
sc('khong-tien-le', 'sofia', 'Không có tiền thối', `
a: Here's five hundred thousand. Sorry, I don't have anything smaller. | Đây năm trăm nghìn. Xin lỗi, tôi không có tờ nhỏ hơn.
1 > b: I'm afraid I can't change that. Could you pay by phone instead? | Tiếc là tôi không đổi được tờ đó. Bạn trả qua điện thoại được không?
.5 > b: I have no change. | Tôi không có tiền thối.
0 > x: Then I'll keep the change. | Vậy tôi giữ tiền thừa nhé.
x: The ride was forty thousand! You can't be serious. | Cuốc xe có bốn mươi nghìn! Bạn đùa à.
1 > b: Just joking, sorry. Can you pay by phone? | Tôi đùa thôi, xin lỗi. Bạn trả qua điện thoại được không?
.5 > b: OK. Other money? | Ừ. Có tiền khác không?
0 > b: I am serious. | Tôi nói thật.
b: My phone battery has died. What else can we do? | Điện thoại tôi hết pin. Còn cách nào khác không?
1 > c: I could buy a drink at that shop and get some change. | Tôi có thể mua nước ở tiệm kia để có tiền lẻ.
.5 > c: Ask somebody. | Hỏi ai đó đi.
0 > c: Nothing. It's your problem. | Không. Đó là chuyện của bạn.
c: Good thinking. Let me buy us both a drink, then. | Hay đó. Vậy để tôi mua nước cho cả hai.
1 > .: That's kind of you. I'll have an iced tea, please. | Bạn tốt quá. Cho tôi trà đá nhé.
.5 > .: OK, tea. | Được, trà.
0 > .: I want the most expensive one. | Tôi muốn ly mắc nhất.`);
sc('khach-doi-huong', 'marie', 'Khách bực vì đi đường vòng', `
a: The map says we should have turned left. Are you taking a longer way? | Bản đồ nói đáng ra mình rẽ trái. Bạn đi đường vòng à?
1 > b: It is a little longer, but the other road is being repaired. | Có dài hơn chút, nhưng đường kia đang sửa.
.5 > b: This way is better. | Đường này tốt hơn.
0 > x: Do you want to drive? | Bạn muốn lái không?
x: No, I want an honest answer. | Không, tôi muốn câu trả lời thật.
1 > b: Fair enough. The left road is closed, so I went around it. | Cũng phải. Đường bên trái bị chặn nên tôi đi vòng.
.5 > b: That road is closed. | Đường đó bị chặn.
0 > b: You don't trust me. | Bạn không tin tôi.
b: I see. I wish you had told me before. | Tôi hiểu. Giá mà bạn nói trước.
1 > c: You're right, I should have explained. The price stays the same. | Đúng vậy, đáng ra tôi nên giải thích. Giá vẫn như cũ.
.5 > c: Sorry, I forgot. | Xin lỗi, tôi quên.
0 > c: You didn't ask. | Bạn đâu có hỏi.
c: That's all right, then. Actually, this street is lovely. | Vậy thì ổn. Thật ra con đường này đẹp đó.
1 > .: If you like, I can stop for a minute so you can take a photo. | Nếu thích, tôi dừng một phút cho bạn chụp hình.
.5 > .: Yes, it is. | Ừ, đẹp.
0 > .: It costs more to look. | Ngắm thì tính thêm tiền.`);
sc('mang-nham-do', 'kenji', 'Giao nhầm túi đồ ăn', `
a: Excuse me, this isn't what I ordered. I'm allergic to peanuts. | Xin lỗi, đây không phải món tôi gọi. Tôi dị ứng đậu phộng.
1 > b: Please don't eat it! I must have mixed up two orders. | Bạn đừng ăn nhé! Chắc tôi lẫn hai đơn rồi.
.5 > b: Oh, wrong bag. | Ồ, nhầm túi.
0 > x: Just take the peanuts out. | Bạn gắp đậu phộng ra là được.
x: That could send me to the hospital! | Vậy tôi có thể phải vào viện đó!
1 > b: I'm terribly sorry. I didn't understand how serious it was. | Tôi thật sự xin lỗi. Tôi không hiểu là nghiêm trọng vậy.
.5 > b: Sorry. Don't eat it. | Xin lỗi. Đừng ăn.
0 > b: Only a small hospital. | Bệnh viện nhỏ thôi.
b: So where is my food now? | Vậy đồ ăn của tôi giờ ở đâu?
1 > c: It's probably with another customer. I'll order a fresh one for you. | Chắc ở chỗ khách khác. Tôi sẽ đặt phần mới cho bạn.
.5 > c: I don't know. I'll look. | Tôi không biết. Để tôi tìm.
0 > c: Somebody is enjoying it. | Có người đang ăn ngon lành.
c: How long will that take? I'm starving. | Mất bao lâu? Tôi đói lắm rồi.
1 > .: About fifteen minutes. I'll make sure there are no peanuts in it. | Khoảng mười lăm phút. Tôi sẽ bảo đảm không có đậu phộng.
.5 > .: Fifteen minutes. | Mười lăm phút.
0 > .: Drink some water first. | Uống nước đỡ đi.`);
sc('khach-san-het-phong', 'olu', 'Khách sạn hết phòng', `
a: The hotel has lost my booking, and it's fully booked tonight! | Khách sạn làm mất đặt phòng của tôi, mà tối nay hết phòng rồi!
1 > b: That's awful. Would you like me to help you find another place? | Tệ quá. Bạn muốn tôi giúp tìm chỗ khác không?
.5 > b: Oh no. Bad hotel. | Ôi không. Khách sạn tệ.
0 > x: Did you forget to pay? | Bạn quên trả tiền hả?
x: No! I paid two weeks ago, and I have the email here. | Không! Tôi trả hai tuần trước, có thư đây.
1 > b: Then it's clearly their mistake. Let me help you. | Vậy rõ là lỗi của họ. Để tôi giúp bạn.
.5 > b: OK, I believe you. | Ừ, tôi tin bạn.
0 > b: Emails can be fake. | Thư giả cũng có mà.
b: Thanks. I need something clean, quiet and not too expensive. | Cảm ơn. Tôi cần chỗ sạch, yên tĩnh, không quá đắt.
1 > c: My aunt runs a homestay nearby. Shall I call and ask if there's a room? | Dì tôi có homestay gần đây. Tôi gọi hỏi còn phòng không nhé?
.5 > c: There are many hotels here. | Ở đây nhiều khách sạn lắm.
0 > c: You want too much. | Bạn đòi hỏi quá.
c: Yes, please. And what about my money from the first hotel? | Có, nhờ bạn. Còn tiền ở khách sạn đầu thì sao?
1 > .: Show them the email and ask for a full refund before we leave. | Đưa họ xem thư và yêu cầu hoàn đủ tiền trước khi mình đi.
.5 > .: Ask for it. | Đòi lại đi.
0 > .: Forget about it. | Bỏ đi.`);
sc('be-lac-me', 'priya', 'Gặp em bé đi lạc', `
a: Look, that little girl is crying. I think she's lost. | Kìa, bé gái kia đang khóc. Chắc bé bị lạc.
1 > b: Let's stop and ask her gently if she needs help. | Mình dừng lại, nhẹ nhàng hỏi bé cần giúp không.
.5 > b: We can look. | Mình xem thử.
0 > x: Children cry all the time. | Con nít lúc nào chẳng khóc.
x: She's all alone! We can't just drive away. | Bé có một mình! Mình không thể cứ đi được.
1 > b: You're right. I'll park over there, and we'll talk to her. | Bạn nói đúng. Tôi đậu xe kia, rồi mình nói chuyện với bé.
.5 > b: OK, one minute. | Được, một phút thôi.
0 > b: You go. I'll wait. | Bạn đi đi. Tôi đợi.
b: She says she was in the market with her mother. | Bé nói đi chợ với mẹ.
1 > c: Her mother is probably still there. Let's wait where she can see us. | Mẹ bé chắc còn ở đó. Mình đợi ở chỗ mẹ dễ thấy.
.5 > c: Let's go to the market. | Mình vào chợ đi.
0 > c: Let's take her home on the bike. | Mình chở bé về nhà đi.
c: What if nobody comes? | Nếu không ai tới thì sao?
1 > .: If nobody comes in ten minutes, we'll ask the police for help. | Nếu mười phút nữa không ai tới, mình nhờ công an giúp.
.5 > .: We call somebody. | Mình gọi ai đó.
0 > .: Then we leave her with a seller. | Vậy mình để bé cho người bán hàng.`);
// ---------- Kịch bản giai đoạn 4 cho năm mini game cũ: câu điều kiện, bị động, mệnh đề quan hệ ----------
{
  const hd4 = (id, nv, en, vi, its, chao, a, why) => kich('hoiduong', 4, id, { nv, en, vi, its, chao, a, why });
  hd4('duong-bi-chan', 'brown', "The road I usually take has been closed. Is there an alternative route to {X}?", 'Con đường tôi hay đi bị chặn rồi. Có đường khác tới {V} không?', ['tu.alternative-route'], ["If I'd known, I would have left earlier.", 'Nếu biết trước thì tôi đã đi sớm hơn.'], [["Don't worry. This way isn't much longer.", 'Đừng lo. Đường này không xa hơn bao nhiêu.'], ['Yes, you left it at home.', 'Vâng, ông để nó ở nhà.'], ['You would know if you had closed it.', 'Ông sẽ biết nếu ông đã đóng nó.']], '“If I’d known, I would have…” nói chuyện đã lỡ. Khách tiếc thì trấn an.');
  hd4('phong-vien', 'marie', "I'm writing about buildings that are being restored. Could you direct me to {X}?", 'Tôi đang viết về các công trình đang được trùng tu. Bạn chỉ tôi tới {V} được không?', ['tu.restore', 'tu.landmark'], ['Would local people mind being interviewed?', 'Người dân có ngại bị phỏng vấn không?'], [['Not as long as you ask politely first.', 'Không, miễn là bạn hỏi lịch sự trước.'], ['Yes, they are building an interview.', 'Vâng, họ đang xây buổi phỏng vấn.'], ['They are not minded by local people.', 'Họ không được người dân trông.']], '“Would they mind…?” hỏi có phiền không. “Not as long as…” là không, miễn là.');
  hd4('chay-bo', 'olu', "I'm supposed to meet a volunteer whose name I've forgotten at {X}.", 'Tôi phải gặp một tình nguyện viên ở {V} mà quên mất tên rồi.', ['tu.volunteer', 'tu.be-supposed-to'], ["She's going to be annoyed if I turn up late.", 'Tôi mà tới trễ là cô ấy bực đó.'], [["I'm sure she'll understand if you explain.", 'Tôi chắc cô ấy sẽ hiểu nếu bạn giải thích.'], ['She turned the music up late.', 'Cô ấy vặn nhạc to lên muộn.'], ['If you are late, you are a volunteer.', 'Nếu trễ thì bạn là tình nguyện viên.']], '“Turn up” là có mặt, xuất hiện.');
  hd4('khu-di-bo', 'emma', "I've heard the area around {X} has been turned into a pedestrian zone.", 'Tôi nghe nói khu quanh {V} đã thành phố đi bộ.', ['tu.pedestrian-zone', 'tu.turn-into'], ['Does that mean I have to park somewhere else?', 'Vậy là tôi phải đậu xe chỗ khác hả?'], [["Yes, vehicles aren't allowed there after six.", 'Đúng rồi, sau sáu giờ xe không được vào.'], ['Yes, the park is somewhere else.', 'Vâng, công viên ở chỗ khác.'], ['It means that pedestrians are parked.', 'Nghĩa là người đi bộ được đậu.']], '“Park” ở đây là đậu xe.');
  hd4('hen-ky-hop-dong', 'priya', "I'm signing a contract near {X} in half an hour. What's the quickest way?", 'Nửa tiếng nữa tôi ký hợp đồng gần {V}. Đi đường nào nhanh nhất?', ['tu.sign-contract', 'tu.within-reach'], ['Is it likely that I will hit traffic?', 'Có khả năng tôi gặp kẹt xe không?'], [["Not at this hour, unless it starts to rain.", 'Giờ này thì không, trừ khi trời mưa.'], ['It is not polite to hit people.', 'Đánh người là bất lịch sự.'], ['Yes, I like traffic very much.', 'Vâng, tôi rất thích giao thông.']], '“Hit traffic” là gặp kẹt xe.');
  hd4('mat-song', 'jack', "My phone's lost its signal, so I can't tell where {X} is. Any idea?", 'Điện thoại mất sóng nên tôi không biết {V} ở đâu. Bạn biết không?', ['tu.signal', 'tu.rely-on'], ['I rely on my phone far too much.', 'Tôi phụ thuộc điện thoại quá mức.'], [['So do most of us, to be honest.', 'Nói thật thì phần lớn chúng ta đều vậy.'], ['So is your phone, too much.', 'Điện thoại bạn cũng vậy, quá mức.'], ['Neither do I like honest phones.', 'Tôi cũng không thích điện thoại thật thà.']], 'Đồng tình với câu khẳng định: “So do I / So do most of us”.');
  hd4('phim-truong', 'sofia', "Apparently, a film that's based on a true story was shot at {X}.", 'Nghe nói một bộ phim dựa trên chuyện thật được quay ở {V}.', ['tu.be-based-on', 'tu.portray'], ['Would you like to be in a film one day?', 'Bạn có muốn đóng phim một ngày nào đó không?'], [["Only if I could play a motorbike driver!", 'Chỉ khi tôi được đóng vai xe ôm!'], ['Yes, I would like some film, please.', 'Vâng, cho tôi ít phim.'], ['One day has twenty-four hours.', 'Một ngày có hai mươi bốn tiếng.']], 'Câu hỏi giả định thì đáp vui bằng “Only if I could…”.');
  hd4('thay-doi', 'kenji', "I was told to look for {X}, whereas my map shows nothing there.", 'Người ta bảo tôi tìm {V}, trong khi bản đồ không ghi gì ở đó.', ['tu.whereas', 'tu.to-some-extent'], ['Can I trust these maps at all?', 'Mấy bản đồ này có tin được không?'], [['To some extent, but it helps to ask people.', 'Ở mức nào đó thôi, hỏi người ta vẫn hơn.'], ['Yes, they are very shy maps.', 'Vâng, bản đồ rất nhút nhát.'], ['No, trust is at the end of the road.', 'Không, niềm tin ở cuối đường.']], '“To some extent” là ở mức độ nào đó.');

  const dc4b = (id, nv, nhom, en, vi, chao, a, why) => kich('dicho', 4, id, { nv, nhom: nhom.split(' '), en, vi, chao, a, why });
  dc4b('it-lang-phi', 'emma', 'carot khoai cachua hanh trung banh', "I'm trying to reduce food waste, so please buy only what's on the list: {L}.", 'Tôi đang cố bớt bỏ phí đồ ăn, nên chỉ mua đúng danh sách thôi: {L}.', ['These tomatoes are a bit soft. I would sell them for less.', 'Cà chua này hơi mềm. Tôi bán rẻ hơn cho.'], [["Perfect. They'd be thrown away otherwise.", 'Tuyệt. Không thì chúng bị bỏ đi mất.'], ['I would be softer than them.', 'Tôi sẽ mềm hơn chúng.'], ['Throw them at me, please.', 'Ném vào tôi đi.']], '“Otherwise” là nếu không thì.');
  dc4b('khach-san', 'kenji', 'tom thit gao mam chanh ot', "A dish that I tried last night was so good that I want to make it. I need {L}.", 'Món tôi ăn tối qua ngon tới mức tôi muốn tự làm. Tôi cần {L}.', ['It has to be simmered slowly, or it will be tough.', 'Phải ninh nhỏ lửa, không thì dai lắm.'], [['How long should it be cooked for?', 'Nên nấu trong bao lâu?'], ['I am tough, so I will be slow.', 'Tôi cứng cỏi nên sẽ chậm.'], ['It has to be tougher than me.', 'Nó phải dai hơn tôi.']], 'Được dặn cách nấu thì hỏi thêm bằng bị động: “should it be cooked”.');
  dc4b('dia-phuong', 'olu', 'cam xoai muong dauhu toi hoa', "I'd rather buy things that are grown locally. Could you find {L}?", 'Tôi thích mua đồ trồng tại địa phương hơn. Bạn tìm giúp {L} nhé?', ['Everything here was picked this morning by my brother.', 'Mọi thứ ở đây sáng nay em trai tôi hái.'], [["Then it couldn't be fresher.", 'Vậy thì không gì tươi hơn.'], ['Then he could pick me up.', 'Vậy anh ấy đón tôi được.'], ['It was better than your brother.', 'Nó tốt hơn em trai cô.']], '“It couldn’t be fresher” nghĩa là tươi hết mức.');
  dc4b('tu-thien', 'sofia', 'gao mi trung mam sua dauhu', "These will be handed out to families who were affected by the flood: {L}.", 'Mấy món này sẽ phát cho các gia đình bị ảnh hưởng lũ: {L}.', ['In that case, let me add something for free.', 'Nếu vậy để tôi tặng thêm một ít.'], [["That's so generous. They'll be grateful.", 'Cô rộng lượng quá. Họ sẽ biết ơn lắm.'], ['In what case did you put it?', 'Cô để nó trong va li nào?'], ['Free families are affected too.', 'Gia đình tự do cũng bị ảnh hưởng.']], '“In that case” là nếu vậy thì.');
  dc4b('bac-si-dan', 'brown', 'muong carot cam chuoi dauhu cachua', "My doctor says I should have cut down on salt years ago. Let's get {L}.", 'Bác sĩ nói đáng ra tôi nên giảm muối từ nhiều năm trước. Mình mua {L} đi.', ['Dark vegetables are said to be rich in iron.', 'Người ta nói rau đậm màu giàu chất sắt.'], [['So I have been told. I wish they tasted like cake!', 'Tôi cũng nghe vậy. Ước gì chúng có vị như bánh!'], ['Iron is too hard for my teeth.', 'Sắt cứng quá, răng tôi chịu không nổi.'], ['They said it to the vegetables.', 'Họ nói điều đó với rau.']], '“Are said to be” là người ta nói rằng. “Iron” ở đây là chất sắt.');
  dc4b('tiet-kiem', 'jack', 'mi khoai trung chuoi gao carot', "If prices keep rising, I'll have to live on noodles. Today I need {L}.", 'Giá mà cứ tăng thì tôi phải sống bằng mì mất. Hôm nay tôi cần {L}.', ['Prices have gone up because of the dry weather.', 'Giá tăng vì trời khô hạn.'], [["I see. It must be hard for you as well.", 'Tôi hiểu. Chắc cô cũng khó khăn.'], ['Then they should come down the stairs.', 'Vậy chúng nên đi xuống cầu thang.'], ['The weather is too expensive.', 'Thời tiết mắc quá.']], 'Nghe lý do thì tỏ ra thông cảm: “It must be hard for you”.');
  dc4b('di-ung', 'priya', 'tom ga dauhu gao thom chanh', "One of my guests has an allergic reaction to nuts, so be careful. I need {L}.", 'Một vị khách của tôi bị dị ứng các loại hạt, nên cẩn thận nhé. Tôi cần {L}.', ['This sauce may contain peanuts. Shall I check?', 'Nước chấm này có thể có đậu phộng. Để tôi xem nhé?'], [["Yes, please. It's better to be safe than sorry.", 'Vâng, nhờ cô. Cẩn thận vẫn hơn.'], ['No, the sauce is not my guest.', 'Không, nước chấm không phải khách tôi.'], ['Yes, please write me a check.', 'Vâng, viết cho tôi tấm séc.']], '“Better safe than sorry” là cẩn thận vẫn hơn.');
  dc4b('lop-hoc-nau', 'marie', 'banh cachua hanh thit ot trung', "I'm teaching a class whose students have never cooked before. We need {L}.", 'Tôi dạy một lớp mà học viên chưa từng nấu ăn. Mình cần {L}.', ['What will they be making?', 'Họ sẽ làm món gì?'], [['Something simple, provided that nobody burns it.', 'Món đơn giản thôi, với điều kiện không ai làm cháy.'], ['They will be made by students.', 'Họ sẽ được học viên làm ra.'], ['They make a lot of noise.', 'Họ làm ồn lắm.']], '“Provided that” là với điều kiện là.');

  const hr4 = (id, mon, en, vi, a, why, its = []) => kich('hangrong', 4, id, { mon, en, vi, a, why, its });
  hr4('ve-sinh', 'banhmi', 'How do you keep everything clean on the street?', 'Bán ngoài đường sao giữ sạch được?', [['The food is kept covered, and I change my gloves often.', 'Đồ ăn luôn được đậy và tôi thay găng thường xuyên.'], ['The street is cleaned by the food.', 'Đường được đồ ăn dọn sạch.'], ['Nobody has got ill yet, I think.', 'Chưa ai bệnh, tôi nghĩ vậy.']], 'Trả lời bằng việc cụ thể mình làm, dùng bị động “is kept covered”.', ['tu.hygiene']);
  hr4('nguon-goc', 'cafe', 'Where do your beans come from?', 'Hạt cà phê của bạn từ đâu?', [["They're grown by a family that I've known for years.", 'Do một gia đình tôi quen nhiều năm trồng.'], ['They came by bus this morning.', 'Sáng nay chúng đi xe buýt tới.'], ['They are from the bag over there.', 'Từ cái bao đằng kia.']], 'Khách hỏi nguồn gốc, không hỏi chở bằng gì.', ['tu.source-locally']);
  hr4('mang-ly', 'trada', "Would it be cheaper if I brought my own cup?", 'Nếu tôi mang ly riêng thì có rẻ hơn không?', [["It would, and there'd be less rubbish as well.", 'Có, mà còn đỡ rác nữa.'], ['It will be a cup tomorrow.', 'Ngày mai nó sẽ là cái ly.'], ['If you bring it, you must wash mine.', 'Nếu mang thì bạn phải rửa ly tôi.']], 'Hỏi “Would it…?” thì đáp “It would”.', ['tu.environmentally']);
  hr4('mon-la', 'goicuon', "I've never eaten this. How should it be eaten?", 'Tôi chưa ăn món này bao giờ. Ăn sao đây?', [["It's dipped in this sauce and eaten with your hands.", 'Chấm nước này rồi ăn bằng tay.'], ['It should be eaten by somebody else.', 'Nên để người khác ăn.'], ['It is eaten every Tuesday at noon.', 'Nó được ăn mỗi trưa thứ ba.']], '“How” hỏi cách ăn. Dùng bị động “is dipped, eaten”.', ['tu.be-served-with']);
  hr4('gia-tang', 'nuocmia', "Hasn't the price gone up since last month?", 'Giá tăng so với tháng trước phải không?', [['Yes, slightly. Sugar cane has become more expensive.', 'Vâng, tăng chút. Mía lên giá rồi.'], ['No, it has gone up the hill.', 'Không, nó lên đồi rồi.'], ['Yes, because you look rich.', 'Vâng, vì bạn trông giàu.']], 'Thừa nhận nhẹ nhàng “slightly” rồi nêu lý do thật.', ['tu.due-to']);
  hr4('thu-lai', 'che', "It's an acquired taste, isn't it?", 'Món này phải ăn quen mới thích nhỉ?', [["For some people, yes. You could try a small one first.", 'Với vài người thì đúng. Bạn thử ly nhỏ trước đi.'], ['Yes, I acquired it from a bank.', 'Vâng, tôi có nó từ ngân hàng.'], ["If you don't like it, that's your problem.", 'Không thích thì kệ bạn.']], '“An acquired taste” là món ăn quen mới thích.', ['tu.acquired-taste']);
  hr4('nghe-nhan', 'nonla', 'Who are these hats made by?', 'Nón này do ai làm?', [["By women in a village that's famous for them.", 'Do phụ nữ ở một làng nổi tiếng nghề nón.'], ['They are made by putting them on.', 'Chúng được làm bằng cách đội lên.'], ['By next Friday, I hope.', 'Trước thứ sáu tới, mong vậy.']], '“Made by” hỏi người làm, không hỏi thời hạn.', ['tu.preserve']);
  hr4('dang-video', 'flan', 'Would you mind if I filmed you making this?', 'Tôi quay bạn làm món này có phiền không?', [["Not at all, provided that you don't show the children.", 'Không sao, miễn là đừng quay mấy đứa nhỏ.'], ['Yes, I would mind. Go ahead!', 'Có, tôi phiền. Cứ quay đi!'], ['I have already seen that film.', 'Tôi xem phim đó rồi.']], '“Would you mind…?” muốn đồng ý thì đáp “Not at all”.', ['tu.provided-that']);

  const v4 = (id, nv, ...buoc) => kich('veso', 4, id, { nv, buoc });
  v4('neu-trung', 'jack',
    kv('What would you do if you won the big prize?', 'Nếu trúng giải lớn cô sẽ làm gì?', ['Nếu trúng độc đắc thì cô làm gì?', 'Cô trúng độc đắc khi nào vậy?', 'Cô có bán giải lớn không?'], ['tu.lottery']),
    vk('Cô sẽ trả hết nợ rồi mua một căn nhà nhỏ.', [["She'd pay off her debts and buy a small house.", 'Cô ấy sẽ trả hết nợ rồi mua căn nhà nhỏ.'], ["She paid her debts by selling her house.", 'Cô ấy bán nhà để trả nợ.'], ["She'd borrow money to buy a big house.", 'Cô ấy sẽ vay tiền mua nhà lớn.']], ['tu.debt'], 'Chuyện giả định dùng “would” (viết tắt ’d).'),
    kv("Wouldn't you travel abroad?", 'Cô không đi nước ngoài chơi hả?', ['Cô không muốn đi nước ngoài chơi sao?', 'Cô từ nước ngoài về hả?', 'Cô có bà con nước ngoài không?'], ['tu.abroad']),
    vkx('Cô sợ đi máy bay lắm.', 'She is terrified of flying.', ['fly', 'terrible']), ts("Ha! Then here's to that house. Seven tickets!", 'Ha! Vậy chúc cô có căn nhà đó. Bảy vé!', 7),
    vk('Cậu mà trúng thì nhớ quay lại thăm cô nghe.', [['If you win, make sure you come back and visit her.', 'Nếu trúng, nhớ quay lại thăm cô ấy.'], ['If you visit her, you will win.', 'Nếu thăm cô ấy, bạn sẽ trúng.'], ['She will visit you when she wins.', 'Cô ấy sẽ thăm bạn khi cô ấy trúng.']]));
  v4('hoc-phi', 'priya',
    kv('Is this income enough to live on?', 'Thu nhập này đủ sống không cô?', ['Tiền bán vé có đủ sống không cô?', 'Cô sống ở đâu vậy?', 'Cô có muốn đổi nghề không?'], ['tu.income']),
    vk('Tạm đủ, nhưng học phí của cháu thì phải vay.', [["Just about, but she has to borrow for her grandson's tuition.", 'Tạm đủ, nhưng phải vay để đóng học phí cho cháu.'], ["Yes, and she lends money to her grandson's school.", 'Đủ, và cô ấy cho trường của cháu vay.'], ["No, so her grandson has left school.", 'Không, nên cháu cô ấy bỏ học.']], ['tu.tuition-fee']),
    kv('Has he applied for a scholarship?', 'Cậu bé đã xin học bổng chưa?', ['Cháu đã nộp đơn xin học bổng chưa cô?', 'Cháu có đi tàu tới trường không?', 'Cháu tốt nghiệp chưa cô?'], ['tu.scholarship']),
    vk('Cô đâu có biết là xin được.', [["She had no idea that it was possible.", 'Cô ấy không biết là có thể xin.'], ["She knows it's impossible to get one.", 'Cô ấy biết không thể xin được.'], ["She asked for one but was refused.", 'Cô ấy xin rồi nhưng bị từ chối.']]), ts("I'll write down a website for you. And two tickets, please.", 'Tôi ghi cho cô một trang web. Và cho tôi hai vé.', 2),
    vkx('Lời khuyên này quý hơn tiền.', 'This advice is worth more than money.', ['worthy', 'most']));
  v4('nguoi-khuyet-tat', 'olu',
    kv('Should there be better jobs for people like you?', 'Có nên có việc tốt hơn cho những người như cô không?', ['Có nên có việc tốt hơn cho người như cô không?', 'Cô có thích người như mình không?', 'Việc của cô có tốt hơn tôi không?'], ['tu.employment']),
    vk('Có chứ, mà ít ai muốn thuê người lớn tuổi.', [["Yes, but few people want to hire the elderly.", 'Có, nhưng ít ai muốn thuê người cao tuổi.'], ["No, because the elderly don't want to work.", 'Không, vì người già không muốn làm.'], ["Yes, and many people want to hire her.", 'Có, và nhiều người muốn thuê cô ấy.']], ['tu.elderly'], '“Few people” là rất ít người.'),
    kv("That's a waste of a lot of experience.", 'Vậy thì phí bao nhiêu kinh nghiệm.', ['Vậy là phí biết bao kinh nghiệm.', 'Cô phí thời gian của tôi quá.', 'Kinh nghiệm là rác thôi.'], ['tu.experience']),
    vkx('Cô vẫn còn khoẻ mà.', 'She is still perfectly healthy.', ['health', 'yet']), ts('I can see that! Eight tickets for my team, please.', 'Nhìn là biết! Cho đội tôi tám vé.', 8),
    vk('Chúc đội con thắng lớn!', [['She hopes your team wins by a lot!', 'Cô ấy chúc đội bạn thắng đậm!'], ['She hopes your team buys a lot!', 'Cô ấy mong đội bạn mua nhiều!'], ['She used to play in a big team!', 'Cô ấy từng chơi trong đội lớn!']]));
  v4('nang-nong', 'emma',
    vk('Nắng kiểu này chắc cô xỉu mất.', [["In this heat, she feels as if she might faint.", 'Nắng vầy cô ấy thấy như sắp xỉu.'], ["She fainted because it was cold.", 'Cô ấy xỉu vì lạnh.'], ["She likes this heat very much.", 'Cô ấy rất thích nắng này.']], ['tu.heatwave']),
    kv("You shouldn't be out here. Is there anywhere you can rest?", 'Cô không nên ở ngoài này. Có chỗ nào nghỉ không cô?', ['Cô đừng đứng ngoài nắng, có chỗ nào nghỉ không?', 'Cô đi ra khỏi đây đi.', 'Cô nghỉ bán luôn hả?']),
    vk('Có cái ghế đá dưới gốc cây đằng kia.', [["There's a bench under that tree over there.", 'Có ghế đá dưới gốc cây kia.'], ["There's a tree on the bench over there.", 'Có cái cây trên ghế đằng kia.'], ["The bench was under repair yesterday.", 'Hôm qua ghế đang sửa.']], ['tu.urban-green']),
    kv("Let's sit there, and I'll get you some water.", 'Mình ra đó ngồi, tôi mua nước cho cô.', ['Ra đó ngồi đi cô, để khách mua nước cho cô.', 'Cô ngồi đó, khách đi về đây.', 'Cô mua nước cho khách nhé.']),
    vkx('Con tốt bụng quá.', 'That is really considerate of you.', ['considering', 'for']), ts('It was nothing. Four tickets, please.', 'Không có gì đâu. Cho tôi bốn vé.', 4));
  v4('tin-gia', 'kenji',
    vk('Trên mạng nói vé số giấy sắp bị bỏ, có thật không con?', [["She's read online that paper tickets will be phased out. Is it true?", 'Cô ấy đọc trên mạng là vé giấy sắp bị bỏ. Có thật không?'], ["She wants paper tickets to be phased out. Do you agree?", 'Cô ấy muốn bỏ vé giấy. Bạn đồng ý không?'], ["She read a paper about the internet. Do you want it?", 'Cô ấy đọc báo về internet. Bạn muốn không?']], ['tu.phase-out']),
    kv("I wouldn't believe it until it's officially announced.", 'Tôi sẽ không tin cho tới khi có thông báo chính thức.', ['Chừng nào có thông báo chính thức thì hãy tin.', 'Tin đó chính thức rồi, cô tin đi.', 'Khách không tin cô.'], ['tu.misinformation']),
    vkx('Nghe vậy cô mừng quá.', 'She is relieved to hear that.', ['relief', 'hearing']),
    kv('A lot of false news is spread to frighten people.', 'Nhiều tin giả được tung ra để doạ người ta.', ['Nhiều tin giả tung ra để người ta sợ.', 'Nhiều người sợ đọc báo.', 'Tin tức bây giờ đáng tin lắm.'], ['tu.spread-disease']), ts("Now, one ticket for me, please.", 'Giờ thì cho tôi một vé.', 1),
    vk('Từ giờ cô sẽ hỏi lại cho chắc rồi mới tin.', [["From now on, she'll check before she believes anything.", 'Từ giờ cô ấy sẽ kiểm tra rồi mới tin.'], ["From now on, she'll believe everything she checks.", 'Từ giờ cô ấy tin mọi thứ mình kiểm tra.'], ["She has always checked everything.", 'Cô ấy luôn kiểm tra mọi thứ.']]));
  v4('tre-em-ban', 'marie',
    kv('Are children allowed to sell tickets?', 'Trẻ em có được bán vé số không cô?', ['Con nít có được phép đi bán không cô?', 'Trẻ em có thích vé số không cô?', 'Cô có bán đồ cho trẻ em không?']),
    vk('Không được, tuổi đó phải đi học chứ.', [["No, they ought to be at school at that age.", 'Không, tuổi đó phải ở trường.'], ["No, their school doesn't sell tickets.", 'Không, trường không bán vé.'], ["Yes, as long as they go to school.", 'Được, miễn là đi học.']], ['tu.compulsory']),
    kv("I'm glad to hear it. Did you work as a child?", 'Nghe vậy tôi mừng. Hồi nhỏ cô có đi làm không?', ['Hồi nhỏ cô có phải đi làm không?', 'Con cô có đi làm không?', 'Cô làm việc với trẻ em hả?'], ['tu.childhood']),
    vk('Có, vì vậy cô mới muốn tụi nhỏ được học.', [["Yes, which is why she wants children to be educated.", 'Có, vì vậy cô ấy muốn trẻ em được học hành.'], ["Yes, because she didn't like children.", 'Có, vì cô ấy không thích trẻ con.'], ["No, she was educated by children.", 'Không, cô ấy được trẻ con dạy.']], ['tu.educate'], '“Which is why” nối lý do với cả câu trước.'), ts('You are an example to all of us. Three tickets.', 'Cô là tấm gương cho mọi người. Ba vé.', 3),
    vkx('Cô chỉ nói thật lòng thôi.', 'She is only being honest.', ['honestly', 'been']));
  v4('quyen-gop', 'sofia',
    kv('Where does the money from the lottery go?', 'Tiền vé số đi đâu vậy cô?', ['Tiền bán vé số được dùng vào đâu?', 'Tiền của tôi đi đâu mất rồi?', 'Cô đi đâu bán vé số?']),
    vk('Cô nghe nói một phần dùng xây trường học.', [["She's heard that part of it is used to build schools.", 'Cô ấy nghe nói một phần để xây trường.'], ["She's heard that schools sell part of it.", 'Cô ấy nghe nói trường bán một phần.'], ["She's building a school with her money.", 'Cô ấy đang xây trường bằng tiền mình.']], ['tu.infrastructure']),
    kv("So even if you lose, somebody benefits.", 'Vậy dù thua thì cũng có người được lợi.', ['Vậy không trúng thì cũng có ích cho người khác.', 'Vậy ai cũng thua hết.', 'Vậy cô lời nhiều lắm.'], ['tu.beneficial']),
    vkx('Nhưng đừng mua quá nhiều.', 'However, nobody should buy too many.', ['much', 'anybody']), ts("Good advice! I'll stop at five.", 'Lời khuyên hay! Tôi dừng ở năm vé.', 5),
    vk('Vui là chính, đừng coi đó là cách làm giàu.', [["It's just for fun, not a way to get rich.", 'Chỉ để vui, không phải cách làm giàu.'], ["Rich people do it for fun.", 'Người giàu làm vậy cho vui.'], ["It's the best way to get rich.", 'Đó là cách làm giàu tốt nhất.']], ['tu.moderation']));
  v4('nho-cu', 'brown',
    vk('Hồi xưa khúc này toàn ruộng lúa không à.', [['This whole area used to be rice fields.', 'Cả khu này xưa là ruộng lúa.'], ['This area is going to be rice fields.', 'Khu này sắp thành ruộng lúa.'], ['She used to be a farmer in this shop.', 'Cô ấy từng làm nông trong tiệm này.']], ['tu.used-to', 'tu.urbanization']),
    kv('Do you miss the way it was?', 'Cô có nhớ khung cảnh hồi đó không?', ['Cô có nhớ cảnh hồi xưa không?', 'Cô có bị lạc đường không?', 'Cô có trễ giờ không?']),
    vk('Nhớ chứ, nhưng giờ có điện có đường, sống đỡ cực hơn.', [["Yes, but with electricity and roads, life is easier now.", 'Có, nhưng giờ có điện, đường nên sống dễ hơn.'], ["Yes, because life was much easier then.", 'Có, vì hồi đó sống dễ hơn nhiều.'], ["No, she has forgotten everything.", 'Không, cô ấy quên hết rồi.']], ['tu.standard-living']),
    kv('I suppose every change has its drawbacks.', 'Chắc thay đổi nào cũng có mặt hạn chế.', ['Chắc đổi thay nào cũng có mặt trái của nó.', 'Chắc cô không có tiền lẻ.', 'Chắc cô nên đổi chỗ ngồi.'], ['tu.drawback']), ts('Six tickets, please, for old times.', 'Cho tôi sáu vé, để nhớ ngày xưa.', 6),
    vkx('Nói chuyện với ông vui lắm.', 'It was a pleasure talking to you.', ['talk', 'please']));

  const tc4 = (id, nv, canh, ...tang) => kich('tuchoi', 4, id, { nv, canh, tang: tang.map(([en, vi, k, kv, c, cv, l, lv]) => ({ en, vi, a: [[k, kv, 'kheo'], [c, cv, 'cung'], [l, lv, 'long']] })) });
  tc4('dau-tu', 'jack', 'Jack rủ bạn góp tiền vào một món đầu tư lạ.',
    ['If you invested ten million now, you would double it in a month!', 'Nếu bạn góp mười triệu bây giờ, một tháng là gấp đôi!', "It sounds exciting, but I never invest in things I don't fully understand.", 'Nghe hấp dẫn, nhưng tôi không góp vào thứ mình chưa hiểu rõ.', "No. It's a scam.", 'Không. Lừa đảo.', 'Well, maybe five million, then.', 'Thôi, vậy năm triệu nhé.'],
    ["You'd regret it if you missed this chance!", 'Bỏ lỡ là bạn hối hận đó!', "Perhaps I would, but I'd rather be careful with my savings.", 'Có thể, nhưng tôi thà cẩn thận với tiền tiết kiệm.', "I won't regret it.", 'Tôi không hối hận.', 'You have a point. How do I pay?', 'Cũng đúng. Trả tiền sao?'],
    ['Fine. Could you at least tell your friends?', 'Thôi được. Bạn kể cho bạn bè được không?', "I'd feel bad if they lost money, so I'd better not. I hope you understand.", 'Họ mất tiền thì tôi áy náy, nên thôi. Mong bạn hiểu.', 'No, leave them alone.', 'Không, để họ yên.', "Sure, I'll send them your number.", 'Được, tôi gửi số bạn cho họ.']);
  tc4('chuyen-ca', 'olu', 'Olu nhờ bạn làm thay cả cuối tuần.',
    ['Would you be able to cover for me all weekend?', 'Bạn làm thay tôi cả cuối tuần được không?', "I would if I could, but I've promised to spend it with my family.", 'Nếu được thì tôi làm rồi, nhưng tôi đã hứa dành cho gia đình.', "No, I'm busy.", 'Không, tôi bận.', "I suppose I could cancel my plans.", 'Chắc tôi huỷ kế hoạch được.'],
    ["Couldn't you do just Saturday, then?", 'Vậy chỉ thứ bảy thôi được không?', "I'm afraid not, but I could ask a colleague who's looking for extra work.", 'Tiếc là không, nhưng tôi hỏi giúp một đồng nghiệp đang tìm việc thêm.', "I've already said no.", 'Tôi nói không rồi mà.', 'Just Saturday? All right.', 'Chỉ thứ bảy hả? Được.'],
    ["You're right. I shouldn't have asked so late.", 'Bạn nói đúng. Đáng ra tôi không nên hỏi trễ vậy.', "Not at all. If you let me know earlier next time, I'll do my best.", 'Không sao. Lần sau báo sớm hơn, tôi sẽ cố.', "No, you shouldn't have.", 'Ừ, đáng ra không nên.', "Don't worry, I'll do both days.", 'Đừng lo, tôi làm cả hai ngày.']);
  tc4('bi-mat', 'emma', 'Emma hỏi chuyện riêng của một người khách khác.',
    ['Is it true that Marie is getting divorced?', 'Có thật là Marie sắp ly hôn không?', "I'd rather not talk about it. It's something you should ask her.", 'Tôi không muốn nói chuyện đó. Bạn nên hỏi chính chị ấy.', "That's none of your business.", 'Không phải việc của bạn.', "Well, don't tell anyone, but...", 'Thôi, đừng kể ai nhé, nhưng mà...'],
    ["Come on, I won't tell a soul!", 'Thôi mà, tôi không kể ai đâu!', "I'm sure you wouldn't, but she trusts me, and I'd like to keep it that way.", 'Tôi tin bạn, nhưng chị ấy tin tôi, và tôi muốn giữ như vậy.', 'I said no.', 'Tôi nói không.', 'OK, if you promise.', 'Được, nếu bạn hứa.'],
    ["You're a good friend. I'm being nosy, aren't I?", 'Bạn là người bạn tốt. Tôi tò mò quá phải không?', "Only a little! Let's talk about your trip instead.", 'Chút xíu thôi! Kể tôi nghe chuyến đi của bạn đi.', 'Yes, you are.', 'Ừ, đúng vậy.', 'No, actually, let me tell you.', 'Không, thật ra để tôi kể.']);
  tc4('qua-dat', 'sofia', 'Sofia tặng bạn món quà quá đắt.',
    ["This watch is for you. I'd like you to have it.", 'Đồng hồ này tặng bạn. Tôi muốn bạn nhận.', "I'm really touched, but I couldn't possibly accept something so valuable.", 'Tôi cảm động lắm, nhưng không thể nhận món quý vậy.', "I don't want it.", 'Tôi không muốn.', 'Wow, thank you! Does it come with a box?', 'Ôi, cảm ơn! Có hộp không?'],
    ['Please! You would be doing me a favor.', 'Nhận đi! Vậy là bạn giúp tôi đó.', "It's the thought that matters, and I'll remember it. Please keep the watch.", 'Tấm lòng mới quan trọng, tôi sẽ nhớ mãi. Bạn giữ đồng hồ đi.', 'No, take it back.', 'Không, cầm về đi.', 'If it helps you, then OK.', 'Nếu giúp được bạn thì được.'],
    ['Then how can I show you how grateful I am?', 'Vậy tôi biết tỏ lòng biết ơn sao đây?', "You already have. A cup of coffee together would be more than enough.", 'Bạn đã làm rồi. Uống với nhau ly cà phê là quá đủ.', "You don't have to.", 'Không cần đâu.', 'Cash is easier than a watch.', 'Tiền mặt dễ hơn đồng hồ.']);
  tc4('phong-van-bat-ngo', 'marie', 'Marie muốn quay phim bạn cho một chương trình.',
    ['Could I film you for a programme about street life?', 'Tôi quay bạn cho chương trình về đời sống đường phố nhé?', "I'm flattered, but I'm not comfortable being filmed.", 'Tôi rất vinh dự, nhưng tôi không thoải mái khi bị quay.', 'No cameras.', 'Không quay phim.', 'Well, I suppose nobody will watch it.', 'Thôi, chắc cũng chẳng ai xem.'],
    ["We could hide your face if that's the problem.", 'Nếu ngại thì tụi tôi che mặt được.', "That's thoughtful of you, but people would still recognize my bike.", 'Bạn chu đáo quá, nhưng người ta vẫn nhận ra xe tôi.', 'The answer is still no.', 'Vẫn là không.', 'In that case, start filming.', 'Vậy thì quay đi.'],
    ['I understand. Do you know anyone who might agree?', 'Tôi hiểu. Bạn biết ai có thể đồng ý không?', "The man who repairs watches on the corner loves telling stories. Try him!", 'Chú sửa đồng hồ góc phố mê kể chuyện lắm. Thử chú ấy xem!', "No, I don't.", 'Không, tôi không biết.', "Only me. Let's do it.", 'Chỉ có tôi. Làm đi.']);
  tc4('vay-xe', 'kenji', 'Kenji muốn mượn xe của bạn đi xa.',
    ['Might I borrow your bike for a trip to the mountains?', 'Tôi mượn xe bạn đi núi được không?', "I wish I could help, but this bike is how I make my living.", 'Ước gì tôi giúp được, nhưng chiếc xe là kế sinh nhai của tôi.', 'No, you might not.', 'Không được.', "I guess I can walk for a few days.", 'Chắc tôi đi bộ vài ngày cũng được.'],
    ['I would pay you twice what you earn in a day.', 'Tôi trả gấp đôi tiền bạn kiếm một ngày.', "That's a generous offer, but if anything happened, I'd be in trouble.", 'Bạn trả hậu quá, nhưng lỡ có gì thì tôi gặp rắc rối.', "It isn't about money.", 'Không phải chuyện tiền.', 'Twice? Here are the keys.', 'Gấp đôi? Chìa khoá đây.'],
    ['I see. Where would you go if you were me?', 'Tôi hiểu. Nếu là tôi thì bạn đi đâu?', "If I were you, I'd rent one from the shop near the station. They're well maintained.", 'Nếu là bạn, tôi thuê ở tiệm gần ga. Xe được bảo trì tốt.', 'Anywhere but here.', 'Đâu cũng được trừ ở đây.', "I'd take my bike, of course.", 'Tôi lấy xe tôi, dĩ nhiên.']);
  tc4('danh-gia-gia', 'priya', 'Priya nhờ bạn viết lời khen giả cho quán của người quen.',
    ["My cousin's cafe needs reviews. Could you write that you loved it?", 'Quán của em họ tôi cần lời khen. Bạn viết là rất thích được không?', "I'd be happy to, once I've actually been there.", 'Tôi sẵn lòng, khi nào tôi tới đó thật đã.', "No, that's lying.", 'Không, vậy là nói dối.', 'Sure. How many stars?', 'Được. Mấy sao?'],
    ['Everybody does it. It would only take a minute.', 'Ai cũng làm vậy. Mất có một phút.', "I know it's common, but people rely on honest reviews, including me.", 'Tôi biết là phổ biến, nhưng người ta dựa vào lời nhận xét thật, cả tôi nữa.', "I'm not everybody.", 'Tôi không phải ai cũng.', 'Only a minute? Go on, then.', 'Một phút thôi hả? Vậy được.'],
    ["Fair enough. Would you come and try it, then?", 'Cũng phải. Vậy bạn tới thử nhé?', "I'd love to. If the coffee's good, I'll say so with pleasure.", 'Rất muốn. Cà phê ngon thì tôi sẵn lòng nói vậy.', 'Maybe.', 'Để xem.', "No need. I'll just write it now.", 'Khỏi cần. Tôi viết luôn đây.']);
  tc4('phan-doi', 'brown', 'Ông Brown có ý kiến mà bạn không đồng ý.',
    ["Young people today are lazy. Don't you agree?", 'Người trẻ bây giờ lười. Bạn đồng ý không?', "I can see why you might think so, but I'm not sure that I agree.", 'Tôi hiểu sao ông nghĩ vậy, nhưng tôi không chắc mình đồng ý.', "No, you're wrong.", 'Không, ông sai rồi.', "Yes, you're absolutely right.", 'Vâng, ông hoàn toàn đúng.'],
    ['But they spend all day on their phones!', 'Nhưng họ dán mắt vào điện thoại cả ngày!', "Some do, whereas others are studying or working on them.", 'Vài người thôi, trong khi người khác học hay làm việc trên đó.', 'So do you.', 'Ông cũng vậy.', 'True. Phones should be banned.', 'Đúng. Nên cấm điện thoại.'],
    ['Hm. I had not looked at it that way.', 'Ừm. Tôi chưa nhìn theo cách đó.', "I've learned a lot from your view too. It's been a good discussion.", 'Tôi cũng học được nhiều từ góc nhìn của ông. Nói chuyện hay thật.', 'Now you know.', 'Giờ ông biết rồi đó.', 'No, your first idea was better.', 'Không, ý đầu của ông hay hơn.']);
}
