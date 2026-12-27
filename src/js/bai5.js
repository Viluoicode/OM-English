// bai5.js: bài nghe và bài đọc giai đoạn 5 (đọc 280-420 từ). Tự viết, bối cảnh hư cấu. Cách ghi câu hỏi: xem đầu mg-radio.js
'use strict';
const ng5 = (...a) => baiMoi(5, 'nghe', ...a), dc5 = (...a) => baiMoi(5, 'doc', ...a);
// ---------- 10 bài nghe ----------
ng5('cho-noi', 'vanhoa', 'Chợ nổi còn lại bao nhiêu ghe', `
Welcome back to River Voices, the program about life on the water.|Chào mừng trở lại chương trình Tiếng Sông, nói về đời sống trên nước.
Thirty years ago, more than five hundred boats traded at this market every morning.|Ba mươi năm trước, mỗi sáng có hơn năm trăm ghe buôn bán ở chợ này.
Today, on a good day, you would be lucky to count two hundred.|Ngày nay, hôm nào đông thì may lắm đếm được hai trăm.
It is tempting to blame tourism, but that is not what the traders themselves told us.|Người ta dễ đổ cho du lịch, nhưng chính người buôn lại không nói vậy.
Most of them point to the new road, which allows trucks to collect fruit directly from the farms.|Phần lớn nhắc tới con đường mới, nhờ đó xe tải vào tận vườn lấy trái cây.
Why, they ask, would anyone load a boat when a truck is three hours faster?|Họ hỏi, xe tải nhanh hơn ba tiếng thì ai chất hàng lên ghe làm gì?
Having said that, visitors have changed the market in a different way.|Nói vậy chứ du khách đã thay đổi chợ theo cách khác.
Boats that used to sell pumpkins by the ton now sell coffee by the cup.|Ghe từng bán bí theo tấn giờ bán cà phê theo ly.
Some call this the death of a tradition, whereas others call it survival.|Có người gọi đó là cái chết của truyền thống, người khác gọi là sống sót.
Ms. Hoa, who has lived on her boat for forty years, belongs firmly to the second group.|Cô Hoa, sống trên ghe bốn mươi năm, rõ ràng thuộc nhóm thứ hai.
"My mother sold pineapples, I sell noodles, and my daughter sells tickets online," she says with a laugh.|"Má tôi bán thơm, tôi bán hủ tiếu, con gái tôi bán vé trên mạng," cô cười nói.
"The river does not mind what we sell."|"Dòng sông đâu để ý mình bán gì."
Next week, we will find out how children who live on boats get to school.|Tuần tới, ta sẽ tìm hiểu trẻ em sống trên ghe đi học thế nào.`, `
D|1|Thirty years ago, over ___ boats traded there each morning.|five hundred
A|4|What do most traders blame for the change?|A new road|Tourists|Bad harvests
D|7|Some boats now sell ___ instead of pumpkins.|coffee
A|9|How does Ms. Hoa feel about the changes?|She accepts them|She is angry about them|She has not noticed them
D|10|Ms. Hoa's daughter sells ___.|tickets
A|12|What is next week's program about?|Children who live on boats|New roads|Online shopping`);
ng5('giac-ngu', 'suckhoe', 'Bài nói về giấc ngủ', `
Good evening, and thank you all for staying awake for a talk about sleep.|Chào buổi tối, cảm ơn mọi người đã thức để nghe nói về giấc ngủ.
Let me begin with a common misconception.|Tôi bắt đầu bằng một quan niệm sai phổ biến.
Many of us believe that we can make up for lost sleep at the weekend.|Nhiều người tin rằng cuối tuần có thể ngủ bù.
You will certainly feel better on Sunday, but your reactions remain slow until about Wednesday.|Chủ nhật bạn chắc chắn thấy khoẻ hơn, nhưng phản xạ vẫn chậm tới khoảng thứ tư.
That matters a great deal if your job involves driving.|Điều đó rất quan trọng nếu bạn làm nghề lái xe.
Now, people often ask me whether they should take sleeping pills.|Người ta hay hỏi tôi có nên uống thuốc ngủ không.
I am not against them, but they treat the symptom rather than the underlying cause.|Tôi không phản đối, nhưng thuốc chỉ trị triệu chứng chứ không trị nguyên nhân sâu xa.
In my experience, the most effective change is also the most boring one.|Theo kinh nghiệm của tôi, thay đổi hiệu quả nhất cũng là thay đổi chán nhất.
Get up at the same time every day, including your days off.|Ngày nào cũng dậy cùng một giờ, kể cả ngày nghỉ.
Not the same bedtime, mind you, but the same time in the morning.|Lưu ý, không phải giờ đi ngủ, mà là giờ dậy buổi sáng.
Your body will gradually work out when it needs to go to bed.|Cơ thể sẽ dần tự biết khi nào cần đi ngủ.
Finally, keep your phone in the kitchen, because a phone beside the bed is never just an alarm clock.|Cuối cùng, hãy để điện thoại trong bếp, vì điện thoại cạnh giường không bao giờ chỉ là đồng hồ báo thức.
If you still sleep badly after a month, please do see a doctor.|Nếu một tháng sau vẫn ngủ kém, bạn nên đi khám.`, `
D|3|After a weekend of extra sleep, reactions stay slow until about ___.|Wednesday
A|6|What is the speaker's view of sleeping pills?|They do not solve the real problem|They should be banned|They work better than exercise
A|9|What should stay the same every day?|The time you get up|The time you go to bed|The time you eat
D|11|The speaker suggests leaving your phone in the ___.|kitchen
D|12|People should see a doctor if they still sleep badly after a ___.|month`);
ng5('phong-van-viec', 'congviec', 'Phỏng vấn xin việc ở toà soạn', `
Thank you for coming in, Emma. Your application was unusual, to put it mildly.|Cảm ơn Emma đã tới. Hồ sơ của bạn, nói nhẹ thôi, là khác thường.|brown
I hope that is a good thing. I have never worked for a newspaper before.|Tôi mong đó là điều tốt. Tôi chưa từng làm cho tờ báo nào.|emma
No, but you have spent two years writing about motorbike taxi drivers. What drew you to them?|Chưa, nhưng bạn đã viết về tài xế xe ôm suốt hai năm. Điều gì khiến bạn chú ý tới họ?|brown
They hear everything. A driver told me about the hospital closing a week before it was announced.|Họ nghe được mọi thứ. Một chú tài xế kể tôi chuyện bệnh viện đóng cửa một tuần trước khi công bố.|emma
And how did you know that you could trust him?|Làm sao bạn biết chú ấy đáng tin?|brown
I didn't. I rang a nurse and the director, and only then did I write the story.|Tôi không biết. Tôi gọi một y tá và giám đốc, sau đó mới viết.|emma
Good. The work here is not glamorous, though. You would start with the weather page.|Tốt. Nhưng việc ở đây không hào nhoáng đâu. Bạn sẽ bắt đầu với trang thời tiết.|brown
I don't mind that at all. What I would find difficult is sitting indoors all week.|Tôi không ngại chút nào. Cái tôi thấy khó là ngồi trong nhà cả tuần.|emma
We could let you out on Thursdays. The salary is modest, I'm afraid, and the hours are irregular.|Thứ năm chúng tôi cho bạn ra ngoài được. Tiếc là lương khiêm tốn, giờ giấc thất thường.|brown
I expected as much. May I keep writing my own blog?|Tôi cũng đoán vậy. Tôi tiếp tục viết blog riêng được không?|emma
By all means, as long as our readers see the story first.|Cứ tự nhiên, miễn là độc giả của chúng tôi đọc trước.|brown
That seems fair. When would you like me to start?|Vậy là hợp lý. Ông muốn tôi bắt đầu khi nào?|emma
The first of March, if you can bear the early mornings.|Mùng một tháng ba, nếu bạn chịu được dậy sớm.|brown`, `
D|3|A driver told Emma about the closing of a ___.|hospital
A|5|What did Emma do before writing the story?|She checked it with two people|She asked another driver|She waited for the announcement
D|6|Emma would begin by working on the ___ page.|weather
A|7|What worries Emma about the job?|Staying inside|Low pay|Early mornings
A|10|What is the condition for keeping her blog?|The newspaper publishes first|She writes it on Thursdays|She does not use her name
D|12|Emma would start on the first of ___.|March`);
ng5('nha-chong-lu', 'nhacua', 'Giới thiệu căn nhà nổi mẫu', `
If you would like to follow me inside, please mind the step.|Mời mọi người theo tôi vào trong, coi chừng bậc thềm.
From the street, this looks like any other small house, but it is able to float.|Nhìn từ đường, đây giống mọi căn nhà nhỏ khác, nhưng nó nổi được.
Beneath the floor there are sixty sealed plastic barrels, most of which were thrown away by factories.|Dưới sàn có sáu mươi thùng nhựa kín, phần lớn do nhà máy bỏ đi.
When the water rises, the house rises with it, held in place by four steel posts.|Khi nước lên, nhà lên theo, được bốn cột thép giữ tại chỗ.
It was tested during last year's flood, when it was lifted almost two meters.|Nó được thử trong trận lũ năm ngoái, khi được nâng lên gần hai mét.
The family inside told us that they had slept through the whole thing.|Gia đình bên trong kể là họ ngủ suốt, không hay biết gì.
The walls are made of bamboo rather than brick, not because it is cheaper, but because it is light.|Tường làm bằng tre chứ không phải gạch, không phải vì rẻ mà vì nhẹ.
Electricity comes from panels on the roof, and rainwater is stored in this blue tank.|Điện lấy từ tấm pin trên mái, nước mưa trữ trong bồn xanh này.
I am often asked what the greatest difficulty was.|Tôi hay được hỏi cái khó nhất là gì.
You might expect me to say money or engineering.|Chắc bạn đoán tôi nói tiền hoặc kỹ thuật.
In fact, it was persuading people to give up their heavy wooden furniture.|Thật ra, đó là thuyết phục người ta bỏ đồ gỗ nặng.
A cupboard that has belonged to your grandmother is not something you leave behind lightly.|Cái tủ của bà để lại đâu dễ bỏ.
We are now building twelve more houses, all of which will be ready before the next rainy season.|Chúng tôi đang làm thêm mười hai căn, đều xong trước mùa mưa tới.`, `
D|2|The house floats on sixty plastic ___.|barrels
D|4|During last year's flood, the house rose nearly ___.|two meters
A|6|Why were bamboo walls chosen?|They do not weigh much|They cost less|They look traditional
A|10|What was the hardest part of the project?|Changing people's minds about furniture|Finding enough money|Designing the steel posts
D|12|Another ___ houses are being built.|twelve`);
ng5('tranh-luan-xe', 'dilai', 'Tranh luận: có nên cấm xe máy ở trung tâm', `
Tonight we ask whether motorbikes should be banned from the city center. Priya, you are in favor.|Tối nay ta bàn có nên cấm xe máy ở trung tâm không. Priya, bạn ủng hộ.|brown
I am, although not immediately. As a doctor, I see what the air does to children's lungs.|Đúng, dù không phải ngay lập tức. Là bác sĩ, tôi thấy không khí làm gì với phổi trẻ em.|priya
Nobody is denying that. But for a delivery driver, a motorbike is not a luxury. It is a kitchen, an office and a wage.|Không ai phủ nhận. Nhưng với người giao hàng, xe máy không phải thứ xa xỉ. Nó là cái bếp, văn phòng và đồng lương.|jack
Which is why I would start by helping people to buy electric ones.|Vì vậy tôi sẽ bắt đầu bằng việc giúp họ mua xe điện.|priya
That sounds reasonable, but who would pay for it?|Nghe hợp lý, nhưng ai trả tiền?|jack
Parking fees for cars. A car takes up the space of six motorbikes, and yet it pays barely twice as much.|Phí đậu ô tô. Một ô tô chiếm chỗ sáu xe máy, vậy mà chỉ trả cỡ gấp đôi.|priya
I must admit I had not thought of that. Still, where would all these batteries be charged?|Phải thừa nhận tôi chưa nghĩ tới. Nhưng ngần ấy pin sẽ sạc ở đâu?|jack
At petrol stations, to begin with. They will need new customers, after all.|Trước hết là ở cây xăng. Dù gì họ cũng cần khách mới.|priya
So it seems the two of you disagree less than I had expected.|Vậy có vẻ hai bạn ít bất đồng hơn tôi tưởng.|brown
On the goal, yes. On the date, not at all. She says five years, and I would say fifteen.|Về mục tiêu thì đúng. Về thời hạn thì không. Cô ấy nói năm năm, tôi nói mười lăm.|jack
Children cannot hold their breath for fifteen years.|Trẻ em không nín thở mười lăm năm được.|priya
On that note, let us hear from our listeners.|Tới đây, mời nghe ý kiến thính giả.|brown`, `
A|1|Why does Priya support the idea?|It would protect children's health|It would reduce noise|It would make parking easier
D|5|A car takes up as much space as ___ motorbikes.|six
A|6|How does Jack react to the idea about parking fees?|He finds it a new and fair point|He refuses to discuss it|He says it has failed before
D|7|Batteries could first be charged at ___.|petrol stations
A|9|What do the two speakers still disagree about?|How soon it should happen|Whether the air is dirty|Who should drive electric bikes`);
ng5('ngon-ngu-mat', 'giaoduc', 'Bài giảng: một ngôn ngữ biến mất', `
In today's lecture, I would like to consider what we lose when a language dies.|Trong bài giảng hôm nay, tôi muốn bàn ta mất gì khi một ngôn ngữ chết đi.
It is estimated that a language disappears roughly every few weeks, although the exact figure is disputed.|Người ta ước tính cứ khoảng vài tuần lại mất một ngôn ngữ, dù con số chính xác còn tranh cãi.
Let me tell you about one that I studied myself, on an island with only nine speakers left.|Tôi kể về một ngôn ngữ tôi từng nghiên cứu, trên hòn đảo chỉ còn chín người nói.
All of them were over seventy, and two of them had not spoken to each other for years because of an argument.|Tất cả đều trên bảy mươi, và hai người đã không nói chuyện nhiều năm vì cãi nhau.
What struck me most was not the grammar but the words for wind.|Điều gây ấn tượng nhất không phải ngữ pháp mà là các từ chỉ gió.
There were fourteen of them, and each told a fisherman whether it was safe to go out.|Có mười bốn từ, và mỗi từ báo cho người đánh cá biết ra khơi có an toàn không.
When the last speaker dies, that knowledge will not simply be translated. It will be gone.|Khi người cuối cùng mất, kiến thức ấy sẽ không được dịch ra. Nó sẽ mất hẳn.
Now, some economists argue that fewer languages would make trade easier.|Có nhà kinh tế cho rằng ít ngôn ngữ hơn thì buôn bán dễ hơn.
That may well be true, but the same could be said of having only one kind of food.|Có thể đúng, nhưng nói vậy thì chỉ có một loại đồ ăn cũng thế.
What can be done? Recordings help, but a recording is a photograph, not a living thing.|Làm được gì? Ghi âm có ích, nhưng bản ghi âm là tấm ảnh, không phải vật sống.
The only method that has ever worked is persuading grandparents to speak it to small children.|Cách duy nhất từng có hiệu quả là thuyết phục ông bà nói tiếng đó với trẻ nhỏ.
For next week, please read chapter six and come with one question.|Tuần sau, hãy đọc chương sáu và mang theo một câu hỏi.`, `
D|2|On the island, there were ___ speakers left.|nine
A|3|Why had two of the speakers stopped talking?|They had quarreled|They were too ill|They lived far apart
D|4|The speaker was most impressed by the words for ___.|wind
A|8|What does the speaker suggest about the economists' view?|It ignores the value of variety|It is completely false|It is widely accepted
A|10|According to the speaker, what really saves a language?|Using it with young children|Recording it|Teaching it at university`);
ng5('khieu-nai', 'nhacua', 'Gọi điện khiếu nại căn hộ', `
Riverside Apartments, Sofia speaking. How may I help you?|Căn hộ Ven Sông, Sofia nghe. Tôi giúp gì được ạ?|sofia
Good morning. It's Kenji from 12B. I'm calling about the leak that I reported a fortnight ago.|Chào buổi sáng. Tôi là Kenji ở 12B. Tôi gọi về vụ rò nước đã báo hai tuần trước.|kenji
I'm sorry to hear it hasn't been dealt with. According to my notes, somebody came on the ninth.|Tôi rất tiếc vì chưa giải quyết xong. Theo ghi chú, ngày mùng chín có người tới.|sofia
Somebody did come, but he only took photographs. Since then the ceiling has started to turn black.|Có người tới, nhưng chỉ chụp hình. Từ đó trần nhà bắt đầu đen.|kenji
That must be extremely frustrating. Is anything of yours damaged?|Chắc bực lắm. Đồ của anh có bị hư gì không?|sofia
A bookshelf, but that isn't what concerns me. My daughter has started coughing at night.|Một kệ sách, nhưng tôi không lo chuyện đó. Con gái tôi bắt đầu ho ban đêm.|kenji
In that case, this can't wait. I'll send a plumber this afternoon, between two and four.|Vậy thì không chờ được. Chiều nay tôi cho thợ tới, từ hai tới bốn giờ.|sofia
Thank you. And who will pay for the repairs? My contract says that the tenant does.|Cảm ơn. Còn ai trả tiền sửa? Hợp đồng ghi người thuê trả.|kenji
Only for things you have broken yourself. Water from the flat above is our responsibility.|Chỉ với đồ anh tự làm hỏng. Nước từ căn trên là trách nhiệm của chúng tôi.|sofia
I'm relieved to hear that. Could I have it in writing, please?|Nghe vậy tôi nhẹ cả người. Cho tôi xin bằng văn bản được không?|kenji
Of course. I'll email you within the hour, and I'll take ten percent off next month's rent.|Dĩ nhiên. Trong vòng một tiếng tôi gửi email, và giảm mười phần trăm tiền thuê tháng sau.|sofia
I appreciate that. I would rather have a dry ceiling, though!|Cảm ơn cô. Dù tôi thích trần nhà khô hơn!|kenji`, `
D|3|The first visitor only took ___.|photographs
A|5|What is Kenji most worried about?|His daughter's health|His bookshelf|The cost
D|6|A ___ will come between two and four.|plumber
A|8|Why will the company pay?|The water comes from another flat|The contract has ended|Kenji broke nothing else
D|10|Next month's rent will be reduced by ___ percent.|ten`);
ng5('ong-mat', 'moitruong', 'Người nuôi ong trên sân thượng', `
People assume that bees and cities do not mix, but the opposite is closer to the truth.|Người ta nghĩ ong và thành phố không hợp nhau, nhưng thực tế gần như ngược lại.
I keep eight hives on the roof of a bank, and they produce more honey than my brother's in the countryside.|Tôi nuôi tám tổ trên mái một ngân hàng, và chúng cho nhiều mật hơn tổ của anh tôi ở quê.
How can that be?|Sao lại thế được?
Well, his bees are surrounded by a single crop, which flowers for three weeks and then offers nothing.|Ong của anh ấy ở giữa một loại cây duy nhất, nở hoa ba tuần rồi hết.
Mine have balconies, parks and temple gardens, where something is in flower all year round.|Ong của tôi có ban công, công viên, vườn chùa, quanh năm lúc nào cũng có hoa.
There are also fewer pesticides here, since nobody sprays their window boxes from an airplane.|Ở đây cũng ít thuốc trừ sâu hơn, vì đâu ai phun bồn hoa cửa sổ bằng máy bay.
That is not to say it has been easy.|Nói vậy không có nghĩa là dễ.
The first summer, the roof became so hot that I lost half of my bees.|Mùa hè đầu, mái nóng tới mức tôi mất nửa đàn.
Now I shade the hives with old umbrellas from a street cafe.|Giờ tôi che tổ bằng mấy cây dù cũ của quán cà phê vỉa hè.
The bank was nervous to begin with, and insisted that I sign a promise to pay for any stings.|Lúc đầu ngân hàng lo lắm, bắt tôi ký cam kết đền nếu ong chích ai.
In four years, there has been exactly one, and the person who was stung was me.|Bốn năm nay có đúng một vụ, và người bị chích là tôi.
These days, the manager gives our honey to his best customers instead of calendars.|Giờ giám đốc tặng mật ong cho khách quý thay vì lịch.`, `
D|1|The speaker keeps eight hives on the roof of a ___.|bank
A|4|Why do city bees make more honey?|They have flowers all year|They live in warmer hives|They are a stronger type
D|7|In the first summer, ___ of the bees died.|half
D|8|The hives are protected from the sun by old ___.|umbrellas
A|10|Who has been stung in four years?|Only the speaker|The manager|Several customers`);
ng5('dai-ly-du-lich', 'dilai', 'Thông báo đổi lịch trình tàu sông', `
May I have your attention, please? This is your captain speaking.|Xin quý khách chú ý. Thuyền trưởng đây ạ.
As some of you will have noticed, we have been traveling rather slowly since breakfast.|Như vài người đã thấy, từ bữa sáng tới giờ ta đi khá chậm.
This is due to the unusually low level of the river, not to any fault with the ship.|Đó là do nước sông thấp bất thường, không phải do tàu trục trặc.
Consequently, we will not be able to dock at the pottery village as planned.|Vì vậy ta không cập bến làng gốm như dự định được.
Instead, small boats will take you there in groups of ten, starting at eleven.|Thay vào đó, thuyền nhỏ sẽ chở quý khách theo nhóm mười người, bắt đầu lúc mười một giờ.
Those who find steps difficult may prefer to remain on board, where a cooking class will be held.|Ai đi bậc thang khó có thể ở lại tàu, nơi có lớp nấu ăn.
Lunch has been moved to half past one so that nobody misses it.|Bữa trưa dời tới một giờ rưỡi để không ai bị lỡ.
We still intend to reach the city this evening, albeit two hours behind schedule.|Tối nay ta vẫn dự định tới thành phố, dù trễ hai tiếng.
If this affects your flight, please speak to Marie at the front desk as soon as possible.|Nếu ảnh hưởng chuyến bay, xin gặp Marie ở quầy sớm nhất có thể.
She has already contacted the airlines, and most tickets can be changed free of charge.|Cô ấy đã liên hệ các hãng, hầu hết vé đổi được miễn phí.
I would also ask you not to swim, however tempting the water may look.|Tôi cũng xin quý khách đừng bơi, dù nước trông hấp dẫn tới đâu.
The current is far stronger than it appears.|Dòng chảy mạnh hơn vẻ ngoài nhiều.
Thank you for your patience.|Cảm ơn quý khách đã kiên nhẫn.`, `
A|2|Why is the ship moving slowly?|The water is low|The engine is damaged|The weather is bad
D|4|Passengers will visit the village in groups of ___.|ten
D|5|People who stay on the ship can join a ___.|cooking class
D|7|The ship will arrive ___ hours late.|two
A|11|Why should passengers not swim?|The current is dangerous|The water is dirty|There are other boats`);
ng5('truyen-thong', 'congnghe', 'Phỏng vấn: một tháng không mạng xã hội', `
Marie, you gave up social media for a month. Was it as painful as people imagine?|Marie, bạn bỏ mạng xã hội một tháng. Có khổ như người ta tưởng không?|sofia
The first four days were dreadful. I kept picking up my phone without even knowing why.|Bốn ngày đầu kinh khủng. Tôi cứ cầm điện thoại lên mà không biết để làm gì.|marie
And after that?|Còn sau đó?|sofia
After that, I got bored, and boredom turned out to be the best part.|Sau đó tôi chán, và cái chán hoá ra là phần hay nhất.|marie
That sounds like a contradiction. Could you explain?|Nghe mâu thuẫn quá. Bạn giải thích được không?|sofia
When there is nothing to look at, you begin to notice things. My photographs improved enormously.|Khi không có gì để nhìn, bạn bắt đầu để ý. Ảnh của tôi tiến bộ rất nhiều.|marie
But surely a photographer needs an audience?|Nhưng nhiếp ảnh gia chắc phải cần người xem chứ?|sofia
I used to think so. Not until I stopped counting likes did I realize I had been taking pictures for strangers.|Tôi từng nghĩ vậy. Chỉ khi thôi đếm lượt thích tôi mới nhận ra mình chụp cho người lạ xem.|marie
Did you lose any work because of it?|Bạn có mất việc nào vì chuyện đó không?|sofia
One job, admittedly. On the other hand, an old client phoned me, simply because he couldn't message me.|Phải thừa nhận là mất một việc. Mặt khác, một khách cũ gọi điện cho tôi, chỉ vì không nhắn tin được.|marie
So would you recommend it to everybody?|Vậy bạn có khuyên mọi người làm không?|sofia
Not necessarily. My neighbor sells cakes online, and a month without it would ruin her.|Chưa chắc. Hàng xóm tôi bán bánh trên mạng, nghỉ một tháng là cô ấy sập tiệm.|marie
What I would suggest is one day a week. Choose Sunday, and tell people in advance.|Tôi gợi ý mỗi tuần một ngày. Chọn chủ nhật và báo trước mọi người.|marie`, `
D|1|The first ___ days were the hardest.|four
A|5|What does Marie say boredom helped her to do?|Observe more|Sleep better|Meet new people
A|7|What did she discover about her photographs?|She had taken them to please strangers|They were worth more money|They looked better on paper
D|9|She lost one ___ during the month.|job
A|11|Why would a break not suit her neighbor?|Her business depends on the internet|She has too many friends online|She is afraid of being bored`);
// ---------- 10 bài đọc ----------
dc5('duong-moi', 'dilai', 'Vì sao thêm đường lại thêm kẹt xe', `
When a road is full, the obvious solution is to build a wider one.|Khi đường quá tải, giải pháp hiển nhiên là làm đường rộng hơn.
For decades, that is precisely what cities all over the world have done.|Suốt nhiều chục năm, các thành phố khắp thế giới làm đúng như vậy.
The results have been disappointing, and the reason lies less in engineering than in human behavior.|Kết quả gây thất vọng, và lý do nằm ở hành vi con người hơn là kỹ thuật.
Imagine a town whose main street is blocked every evening.|Hãy hình dung một thị trấn có phố chính tắc mỗi tối.
Some residents avoid the problem by traveling later, others take the bus, and a few simply stay at home.|Vài người tránh bằng cách đi trễ hơn, người khác đi xe buýt, một số ở nhà luôn.
Then two extra lanes are opened, and for several months everybody is delighted.|Rồi hai làn mới được mở, và mấy tháng đầu ai cũng vui.
Gradually, however, the people who had changed their habits change them back.|Nhưng dần dần, những người từng đổi thói quen lại đổi về như cũ.
Bus passengers return to their motorbikes, and families who had shopped nearby drive to the large stores across town.|Khách đi buýt quay lại xe máy, gia đình từng mua sắm gần nhà lái xe tới cửa hàng lớn bên kia phố.
New houses are built along the improved road, since it is now so convenient.|Nhà mới mọc dọc con đường đã nâng cấp vì giờ đi lại tiện.
Within a few years, the street is as crowded as it was before, only wider.|Vài năm sau, phố lại đông như trước, chỉ là rộng hơn.
Planners call this effect induced demand: the road itself creates the traffic that fills it.|Nhà quy hoạch gọi đó là nhu cầu phát sinh: chính con đường tạo ra dòng xe lấp đầy nó.
This does not mean that no road should ever be built.|Điều này không có nghĩa là không nên làm đường nào.
A village without a bridge clearly needs one, and trucks have to reach the port somehow.|Một ngôi làng không cầu rõ ràng cần cầu, và xe tải phải tới cảng bằng cách nào đó.
Nor is the effect limited to rich countries or to very large cities.|Hiệu ứng này cũng không chỉ có ở nước giàu hay thành phố rất lớn.
What it does suggest is that roads alone cannot cure congestion in a growing city.|Nhưng nó cho thấy chỉ có đường thì không chữa được kẹt xe ở thành phố đang lớn.
Some places have even tried the opposite approach.|Vài nơi còn thử cách ngược lại.
When one city removed a highway beside its river and planted a park there, many people predicted chaos.|Khi một thành phố bỏ đường cao tốc ven sông để trồng công viên, nhiều người đoán sẽ hỗn loạn.
It never came, because drivers adapted within weeks, just as they had adapted to the highway in the first place.|Chuyện đó không xảy ra, vì tài xế thích nghi trong vài tuần, y như họ từng thích nghi với con đường cao tốc.
The lesson is a humbling one: traffic is not like water, which has to go somewhere, but more like a gas, which expands to fill whatever space it is given.|Bài học khiến ta khiêm tốn: xe cộ không như nước, phải chảy đi đâu đó, mà giống chất khí, nở ra lấp đầy mọi khoảng trống.`, `
T|2|Wider roads have failed mainly because of poor engineering.|F
T|5|People are pleased with new lanes at first.|T
T|-|The city that removed its highway later built another one.|NG
D|10|Experts say that new roads lead to ___ demand.|induced
A|17|What happened after the highway was removed?|Drivers changed their habits quickly|There was chaos for weeks|The river flooded
A|18|Why does the writer compare traffic to a gas?|It fills the space available|It is harmful to breathe|It cannot be seen`);
dc5('ghi-nho', 'giaoduc', 'Quên là một phần của nhớ', `
Most students treat forgetting as an enemy.|Phần lớn học sinh coi quên là kẻ thù.
They underline sentences, read the same page five times and hope that something will stay in their heads.|Họ gạch dưới câu, đọc một trang năm lần và mong có gì đó đọng lại.
Curiously, research into memory suggests that a little forgetting is exactly what they need.|Lạ thay, nghiên cứu về trí nhớ cho thấy quên một chút lại đúng là thứ họ cần.
In one classic type of experiment, two groups study the same list of foreign words.|Trong một kiểu thí nghiệm kinh điển, hai nhóm học cùng một danh sách từ nước ngoài.
The first group reviews the list four times in a single evening.|Nhóm một ôn danh sách bốn lần trong một buổi tối.
The second group also reviews it four times, but spreads these sessions over two weeks.|Nhóm hai cũng ôn bốn lần, nhưng rải ra trong hai tuần.
If both groups are tested the next morning, the first often does slightly better.|Nếu kiểm tra ngay sáng hôm sau, nhóm một thường làm nhỉnh hơn.
If they are tested a month later, the difference is reversed, and it is no longer slight.|Nếu kiểm tra sau một tháng, kết quả đảo ngược, và chênh lệch không còn nhỏ.
The results have been repeated with children, with adults and with subjects as different as history and mathematics.|Kết quả được lặp lại với trẻ em, người lớn và những môn khác nhau như lịch sử và toán.
Why should this be?|Vì sao vậy?
One explanation is that remembering is not like opening a drawer but like walking along a path.|Một cách giải thích là nhớ không giống mở ngăn kéo mà giống đi trên lối mòn.
Each time we make an effort to find our way back, the path becomes a little clearer.|Mỗi lần ta cố tìm đường về, lối đi rõ thêm một chút.
If we return after only five minutes, no effort is required, and hence little is gained.|Nếu năm phút sau đã quay lại thì chẳng cần cố, nên cũng ít được gì.
This also explains why testing yourself works better than reading your notes again.|Điều này cũng giải thích vì sao tự kiểm tra hiệu quả hơn đọc lại ghi chép.
Reading feels comfortable, and we mistake that comfort for knowledge.|Đọc thì dễ chịu, và ta nhầm cảm giác dễ chịu đó với hiểu biết.
A test, on the other hand, feels unpleasant precisely because it shows us what is missing.|Còn kiểm tra thì khó chịu, chính vì nó cho thấy ta thiếu gì.
Many of us therefore avoid it, and choose the method that flatters us instead of the one that helps.|Vì vậy nhiều người né nó, chọn cách làm mình vui thay vì cách giúp được mình.
None of this makes learning effortless.|Không điều gì ở trên khiến việc học trở nên nhẹ nhàng.
It merely suggests that the moment when a word is on the tip of your tongue, and you are almost ready to give up, is not a sign of failure.|Nó chỉ cho thấy khoảnh khắc từ nằm ngay đầu lưỡi, bạn sắp bỏ cuộc, không phải dấu hiệu thất bại.
It is the moment at which learning is actually taking place.|Đó là lúc việc học thật sự diễn ra.`, `
T|6|Studying everything in one evening can help in a test the next day.|T
T|14|Feeling comfortable while reading shows that you know the material.|F
T|-|Older students forget words faster than younger ones.|NG
D|5|The second group spread its reviews over two ___.|weeks
D|10|The writer compares remembering to walking along a ___.|path
A|12|Why is reviewing after five minutes of little use?|It takes no effort|It is too tiring|It confuses the brain`);
dc5('ca-phe-phin', 'vanhoa', 'Ly cà phê nhỏ giọt', `
A visitor who orders coffee in a traditional Vietnamese cafe must first learn to wait.|Du khách gọi cà phê ở quán Việt truyền thống trước hết phải học cách chờ.
A small metal filter sits on top of the glass, and the coffee falls from it one drop at a time.|Một cái phin nhỏ đặt trên ly, cà phê rơi từng giọt.
Nothing can be done to hurry it, short of drinking something else.|Không cách nào làm nhanh hơn, trừ khi uống thứ khác.
Coffee arrived in the country in the nineteenth century, but the drink that developed there owes as much to shortage as to taste.|Cà phê vào nước ta từ thế kỷ mười chín, nhưng thức uống hình thành ở đây có được là do thiếu thốn không kém gì do khẩu vị.
Fresh milk was hard to find and harder to keep in a hot climate, so cafe owners used sweet condensed milk from a can.|Sữa tươi khó kiếm và càng khó giữ ở xứ nóng, nên chủ quán dùng sữa đặc có đường trong lon.
What began as a substitute gradually became the point.|Thứ ban đầu là đồ thay thế dần thành cái cốt lõi.
Offer a regular customer fresh milk today, and he may look at you as if you had suggested soup.|Giờ mời khách quen sữa tươi, có khi ông ấy nhìn bạn như thể bạn vừa mời súp.
The cafe itself is just as important as the cup.|Bản thân quán cũng quan trọng như ly cà phê.
Low plastic stools face the street rather than each other, because the street is the entertainment.|Ghế nhựa thấp quay ra đường chứ không quay vào nhau, vì con đường chính là chỗ xem.
Friends may sit side by side for an hour and exchange no more than a few sentences.|Bạn bè có thể ngồi cạnh nhau cả tiếng mà chỉ nói vài câu.
To an outsider this can look like boredom, but it would be more accurate to call it company.|Người ngoài có thể thấy là chán, nhưng gọi là bầu bạn thì đúng hơn.
An old man reads his newspaper, a lottery seller stops for a rest, and nobody asks anyone to leave.|Một ông cụ đọc báo, một người bán vé số dừng nghỉ, và không ai đuổi ai.
In recent years, international chains have opened on many corners, offering speed, sofas and air conditioning.|Những năm gần đây, chuỗi quốc tế mở ở nhiều góc phố, có sự nhanh chóng, ghế sofa và máy lạnh.
It was widely predicted that the old cafes would vanish.|Nhiều người đoán quán xưa sẽ biến mất.
By and large, they have not.|Nhìn chung thì không.
Young people who meet in the chains to work still go to the pavement when they want to think.|Người trẻ hẹn nhau làm việc ở quán chuỗi vẫn ra vỉa hè khi muốn suy nghĩ.
Some have even become fashionable among the very customers they were expected to lose.|Vài quán còn thành mốt với chính nhóm khách mà người ta tưởng chúng sẽ mất.
Perhaps the explanation is simple.|Có lẽ lý do rất đơn giản.
A drink that takes ten minutes to prepare itself is one of the few remaining excuses for doing nothing at all.|Ly nước mất mười phút mới tự pha xong là một trong ít cái cớ còn lại để không làm gì cả.`, `
T|4|Condensed milk was first chosen because customers preferred it.|F
T|15|Young people use both kinds of cafe.|T
T|-|International chains sell condensed milk coffee.|NG
D|8|The stools face the ___.|street
D|13|People expected that the old cafes would ___.|vanish
A|10|How does the writer explain friends who hardly speak?|They enjoy being together|They are bored|They have argued`);
dc5('dong-bang-lun', 'moitruong', 'Vùng đất đang thấp dần', `
Visitors to a river delta usually notice how flat it is.|Du khách tới vùng đồng bằng thường để ý nó bằng phẳng tới mức nào.
What they cannot see is that it is moving, and that the direction is down.|Thứ họ không thấy là nó đang chuyển động, và là đi xuống.
Deltas are built from mud that rivers carry from the mountains.|Đồng bằng được bồi đắp từ phù sa sông mang từ núi xuống.
Under its own weight, this mud slowly becomes more compact, and the land sinks by a few millimeters a year.|Dưới sức nặng của chính nó, lớp bùn dần nén chặt, và đất lún vài mi-li-mét mỗi năm.
In the past, this hardly mattered, because every flood brought a fresh layer to replace what had been lost.|Ngày xưa điều này không đáng kể, vì mỗi trận lũ mang lớp mới bù phần đã mất.
Three things have upset that balance.|Ba thứ đã phá vỡ thế cân bằng đó.
Dams upstream hold back much of the mud, so that rivers reach the sea almost clean.|Đập ở thượng nguồn giữ lại phần lớn phù sa, nên sông ra biển gần như trong.
Sand is dug from the river beds for the construction industry, which makes the banks unstable.|Cát bị khai thác từ lòng sông để xây dựng, khiến bờ sông mất ổn định.
Above all, millions of people pump water from deep underground, and the land settles into the empty space.|Quan trọng nhất, hàng triệu người bơm nước từ sâu dưới đất, và đất lún xuống khoảng trống.
In some districts, the ground is falling several times faster than the sea is rising.|Ở vài huyện, mặt đất hạ nhanh gấp mấy lần nước biển dâng.
A house that stood safely above the tide thirty years ago may now have water in its kitchen twice a month.|Căn nhà ba mươi năm trước còn cao hơn thuỷ triều, giờ có khi mỗi tháng hai lần nước vào bếp.
This is an uncomfortable fact, but it is also a hopeful one.|Đó là sự thật khó chịu, nhưng cũng đáng hy vọng.
No single country can stop the oceans from rising.|Không một nước nào tự mình chặn được đại dương dâng lên.
Pumping, by contrast, is a local decision, and local decisions can be changed.|Bơm nước thì ngược lại, là quyết định ở địa phương, và quyết định địa phương thay đổi được.
One large Asian city that was sinking rapidly in the last century limited its use of groundwater, and the ground stopped falling within about a decade.|Một thành phố lớn ở châu Á từng lún nhanh vào thế kỷ trước đã hạn chế dùng nước ngầm, và mặt đất ngừng lún trong khoảng một thập kỷ.
It did not rise again, however, which is a reminder that such damage can be halted but not repaired.|Tuy vậy nó không nâng lên lại, nhắc ta rằng thiệt hại kiểu này chặn được chứ không sửa được.
Farmers in the delta are unlikely to give up their wells unless they are offered another source of fresh water.|Nông dân đồng bằng khó bỏ giếng trừ khi có nguồn nước ngọt khác.
Collecting the heavy rain that falls for half the year would be a sensible place to begin.|Trữ lượng mưa lớn rơi suốt nửa năm là khởi đầu hợp lý.`, `
T|4|In the past, floods helped to keep the land at the same height.|T
T|15|The Asian city returned to its original height.|F
T|-|Dams produce most of the electricity used in the delta.|NG
D|7|River banks become unstable when ___ is taken from the river.|sand
A|8|What does the writer see as the most important cause?|Taking water from underground|Building dams|Digging sand
A|13|Why does the writer find the facts hopeful?|People can decide to change what they do|The sea is rising more slowly|Farmers have already closed their wells`);
dc5('nguoi-gia-lam', 'congviec', 'Người làm việc sau tuổi bảy mươi', `
Mr. Tam repairs watches at a wooden table no larger than a school desk.|Ông Tám sửa đồng hồ trên cái bàn gỗ không lớn hơn bàn học sinh.
He is seventy-six, and he has occupied the same corner for forty-one years.|Ông bảy mươi sáu tuổi, ngồi đúng góc phố này bốn mươi mốt năm.
His children, both of whom have good jobs, have begged him to stop.|Hai người con đều có việc tốt, và đã năn nỉ ông nghỉ.
He refuses, although not for the reason they suppose.|Ông không chịu, nhưng không phải vì lý do họ nghĩ.
"They think that I worry about money," he says. "What worries me is Tuesday."|"Tụi nó tưởng tôi lo tiền," ông nói. "Cái tôi lo là thứ ba."
By this he means an ordinary day with nobody to expect him.|Ý ông là một ngày bình thường mà không ai chờ mình.
On such a day, he explains, you could be ill for hours before anyone noticed.|Ngày như vậy, ông giải thích, bạn bệnh mấy tiếng cũng chẳng ai hay.
In many countries, the number of people who work beyond the usual retirement age is climbing.|Ở nhiều nước, số người làm việc quá tuổi nghỉ hưu đang tăng.
Some have no choice, since their pensions are small or do not exist.|Vài người không có lựa chọn, vì lương hưu ít hoặc không có.
It would be dishonest to describe their situation as inspiring.|Gọi hoàn cảnh của họ là truyền cảm hứng thì không thành thật.
Others, like Mr. Tam, could afford to rest and prefer not to.|Người khác như ông Tám đủ sức nghỉ nhưng không muốn.
For them, work provides something that a pension cannot: a reason to shave in the morning.|Với họ, công việc cho thứ mà lương hưu không cho được: một lý do để cạo râu buổi sáng.
Critics object that older workers take jobs from the young.|Người phản đối cho rằng người già lấy mất việc của người trẻ.
Economists are generally doubtful about this, because the number of jobs in an economy is not fixed.|Nhà kinh tế nhìn chung nghi ngờ điều này, vì số việc làm trong nền kinh tế không cố định.
A person who earns also spends, and that spending creates work for somebody else.|Người kiếm tiền cũng tiêu tiền, và việc tiêu đó tạo việc cho người khác.
A more serious objection is that the choice should be a real one.|Một phản đối đáng cân nhắc hơn là lựa chọn phải là lựa chọn thật.
Nobody of seventy-six should have to carry bricks.|Không ai bảy mươi sáu tuổi phải đi vác gạch.
As for Mr. Tam, he admits that fewer watches come to him every year.|Về phần ông Tám, ông thừa nhận mỗi năm càng ít đồng hồ được mang tới.
Good laws would therefore protect both the right to continue and the right to stop.|Vì vậy luật tốt nên bảo vệ cả quyền làm tiếp lẫn quyền dừng lại.
People tell the time by their phones, and cheap watches are thrown away.|Người ta xem giờ bằng điện thoại, đồng hồ rẻ thì vứt.
He does not seem especially troubled.|Ông không có vẻ gì phiền lòng.
Half of those who stop at his table these days have nothing to repair.|Giờ nửa số người ghé bàn ông chẳng có gì để sửa.`, `
T|4|Mr. Tam keeps working because he needs the money.|F
T|13|Most economists do not accept that older workers take jobs from the young.|T
T|-|Mr. Tam's son has offered to take over the business.|NG
D|1|Mr. Tam has worked in the same place for ___ years.|forty-one
A|15|Which objection does the writer take more seriously?|Some old people are forced to work|Old people work too slowly|Young people cannot find jobs
A|21|What does the last sentence suggest?|People come to talk to him|People have lost their watches|His work is of poor quality`);
dc5('tin-gia', 'congnghe', 'Vì sao tin giả chạy nhanh hơn', `
A story appears on your phone: a famous fruit has been found to cure a serious disease.|Trên điện thoại hiện ra tin: một loại trái cây nổi tiếng được phát hiện chữa được bệnh nặng.
It has been shared eleven thousand times, there is a photograph of a man in a white coat, and your aunt has added three exclamation marks.|Tin được chia sẻ mười một nghìn lần, có ảnh một ông mặc áo trắng, và dì bạn thêm ba dấu chấm than.
It is also completely untrue.|Nó cũng hoàn toàn sai.
Researchers who study how news spreads online have found that false stories tend to travel further and faster than accurate ones.|Các nhà nghiên cứu cách tin lan trên mạng thấy tin sai thường đi xa và nhanh hơn tin đúng.
One might suspect automatic accounts, but when these were removed from the data, the pattern scarcely changed.|Có thể nghi do tài khoản tự động, nhưng khi bỏ chúng khỏi dữ liệu, kết quả hầu như không đổi.
The responsibility lies largely with ordinary people like you and me.|Trách nhiệm phần lớn thuộc về người bình thường như bạn và tôi.
The likely explanation is novelty.|Cách giải thích hợp lý là sự mới lạ.
The truth is often something we have half heard before, whereas an invention can be as surprising as its author wishes.|Sự thật thường là điều ta đã loáng thoáng nghe, còn chuyện bịa thì muốn bất ngờ cỡ nào cũng được.
Surprise makes us want to be the first to tell somebody.|Sự bất ngờ khiến ta muốn là người đầu tiên kể cho ai đó.
Being first feels good, and it costs nothing, at least not to the person who presses the button.|Được là người đầu tiên thì thích, lại chẳng tốn gì, ít nhất là với người bấm nút.
It would be comforting to believe that education protects us, but clever people are not immune.|Tin rằng học vấn bảo vệ ta thì dễ chịu, nhưng người thông minh cũng không miễn nhiễm.
If anything, they are better at inventing reasons to believe what they already want to believe.|Nếu có khác thì họ còn giỏi nghĩ ra lý do để tin điều mình đã muốn tin.
What does seem to help is delay.|Thứ có vẻ giúp được là sự chậm lại.
In several studies, people who were asked to wait a few seconds and consider whether a headline was accurate shared fewer false ones.|Trong vài nghiên cứu, người được yêu cầu chờ vài giây và nghĩ xem tiêu đề có đúng không thì chia sẻ ít tin sai hơn.
The effect was not enormous, but it appeared again and again in different countries and age groups.|Tác động không quá lớn, nhưng xuất hiện lặp đi lặp lại ở nhiều nước và lứa tuổi.
Nothing had been taught to them, and nothing had been forbidden.|Họ không được dạy gì, cũng không bị cấm gì.
They had simply been given time to use the judgment that they already possessed.|Họ chỉ được cho thời gian để dùng khả năng phán đoán sẵn có.
So the next time a story makes you gasp, treat the gasp itself as a warning.|Vậy lần tới khi một tin làm bạn sửng sốt, hãy coi chính sự sửng sốt đó là lời cảnh báo.
Read the story again tomorrow, when it has stopped being exciting, and see whether it still deserves your trust.|Mai đọc lại, khi tin đã hết hấp dẫn, xem nó còn đáng tin không.
Then telephone your aunt.|Rồi gọi điện cho dì.`, `
T|4|Automatic accounts are the main reason that false stories spread.|F
T|10|Intelligent people can also believe false stories.|T
T|-|The photograph in the story showed a real doctor.|NG
D|6|The writer believes that false news spreads because of its ___.|novelty
D|13|People shared fewer false headlines after waiting a few ___.|seconds
A|17|What does the writer advise readers to do when a story shocks them?|Be suspicious of it|Share it quickly|Report it to the police`);
dc5('nha-nho', 'nhacua', 'Sống trong mười hai mét vuông', `
When Linh and her husband moved into twelve square meters, their friends gave them six months.|Khi Linh và chồng dọn vào căn mười hai mét vuông, bạn bè cho họ sáu tháng.
That was seven years ago.|Chuyện đó đã bảy năm.
Their home is a former storage room above a tailor's shop, and everything in it has at least two purposes.|Nhà họ là kho cũ phía trên tiệm may, và món gì cũng có ít nhất hai công dụng.
The stairs are also drawers, the table folds into the wall, and the bed is raised every morning by a rope that once belonged to a fishing boat.|Cầu thang cũng là ngăn kéo, bàn gấp vào tường, còn giường được kéo lên mỗi sáng bằng sợi dây từng thuộc một chiếc ghe cá.
Small homes have become fashionable in magazines, where they are usually photographed empty.|Nhà nhỏ trở thành mốt trên tạp chí, nơi chúng thường được chụp lúc trống trơn.
Linh finds these pictures amusing.|Linh thấy mấy tấm ảnh đó buồn cười.
"Nobody shows you the wet raincoats," she says.|"Chẳng ai cho bạn xem mấy cái áo mưa ướt," chị nói.
She is careful not to recommend her way of life to everybody, least of all to families with teenagers.|Chị cẩn thận không khuyên ai cũng sống như mình, nhất là gia đình có con tuổi teen.
Much of the enthusiasm for tiny apartments, she suspects, comes from people who sell them.|Chị ngờ rằng phần lớn sự hào hứng với căn hộ tí hon tới từ người bán chúng.
A room of this size can be cozy if you have chosen it, and a prison if you have not.|Căn phòng cỡ này có thể ấm cúng nếu bạn chọn nó, và là nhà tù nếu không.
She has turned down two invitations to appear in advertisements for them.|Chị đã từ chối hai lời mời đóng quảng cáo cho chúng.
What the couple gave up is easy to list: guests who stay the night, a proper oven, and the freedom to argue in separate rooms.|Thứ hai vợ chồng bỏ đi dễ kể: khách ngủ lại, cái lò nướng tử tế và quyền giận nhau ở phòng riêng.
What they gained took longer to notice.|Thứ họ được thì lâu hơn mới nhận ra.
Because there is no space for things, they rarely buy any, and the money goes on travel instead.|Vì không có chỗ để đồ, họ hiếm khi mua, và tiền dành cho du lịch.
Because there is no living room, they live in the neighborhood, eating on the corner and reading in the park.|Vì không có phòng khách, họ sống ngoài xóm, ăn ở góc phố, đọc sách trong công viên.
Linh knows the names of everyone on the street, which her parents, who own a large house in the suburbs, do not.|Linh biết tên mọi người trong phố, điều mà cha mẹ chị, có nhà lớn ở ngoại ô, không biết.
Next spring, the couple will finally move, since they are expecting a child.|Mùa xuân tới, hai vợ chồng cuối cùng sẽ dọn đi vì sắp có con.
The new apartment has thirty-five square meters, and Linh is already wondering what on earth they will put in it.|Căn hộ mới ba mươi lăm mét vuông, và Linh đang tự hỏi biết để gì trong đó.`, `
T|0|The couple's friends expected them to leave quickly.|T
T|7|Linh thinks that everyone should live in a small home.|F
T|-|The tailor's shop belongs to Linh's husband.|NG
D|3|The bed is lifted every morning by a ___.|rope
A|15|What is different about Linh's parents?|They do not know their neighbors|They live in the same street|They have no garden
A|16|Why is the couple moving?|They are going to have a baby|The rent has gone up|They have too many things`);
dc5('dau-phu', 'anuong', 'Bữa ăn và khí hậu', `
Ask people how to help the climate, and most will mention cars, planes or factories.|Hỏi người ta cách giúp khí hậu, đa số sẽ nhắc ô tô, máy bay hay nhà máy.
Fewer will mention lunch.|Ít người nhắc tới bữa trưa.
Yet producing the food we eat is responsible for roughly a quarter to a third of the gases that are warming the planet.|Vậy mà việc làm ra đồ ăn gây ra khoảng một phần tư tới một phần ba lượng khí làm trái đất nóng lên.
Not all meals are equal, of course.|Dĩ nhiên không phải bữa nào cũng như nhau.
Beef has by far the largest effect, since cattle need a great deal of land and release methane as they digest grass.|Thịt bò tác động lớn nhất, vì bò cần rất nhiều đất và thải mê-tan khi tiêu hoá cỏ.
Beans, tofu and most vegetables require only a small fraction of those resources.|Đậu, đậu hũ và hầu hết rau chỉ cần một phần rất nhỏ nguồn lực đó.
It is often assumed that food is harmful mainly because it travels a long way.|Người ta hay nghĩ đồ ăn gây hại chủ yếu vì được chở từ xa.
In most cases, however, transport accounts for less than a tenth of the total.|Nhưng trong đa số trường hợp, vận chuyển chiếm chưa tới một phần mười.
A local steak is therefore usually worse for the climate than beans that have crossed an ocean.|Vì vậy miếng bò địa phương thường hại khí hậu hơn đậu đã vượt đại dương.
Ships and trains carry enormous loads, so the share of each packet is tiny.|Tàu thuỷ và tàu hoả chở lượng khổng lồ, nên phần của mỗi gói rất nhỏ.
Foods that are flown, such as fresh berries in winter, are an exception.|Đồ ăn chở bằng máy bay, như dâu tươi mùa đông, là ngoại lệ.
Does this mean that everybody ought to become a vegetarian?|Vậy ai cũng nên ăn chay sao?
Such advice tends to be ignored, and arguably it deserves to be, because it asks for everything at once.|Lời khuyên đó thường bị bỏ qua, và có thể nói là đáng, vì nó đòi mọi thứ cùng lúc.
A cook in a school in the south tried something more modest.|Một đầu bếp ở trường học miền Nam thử cách khiêm tốn hơn.
She did not remove meat from the menu; she merely wrote the tofu dishes at the top and described them better.|Cô không bỏ thịt khỏi thực đơn; cô chỉ ghi món đậu hũ lên đầu và mô tả hấp dẫn hơn.
She had noticed that hungry children rarely read past the third line.|Cô để ý thấy trẻ đang đói hiếm khi đọc quá dòng thứ ba.
"Tofu" became "crispy golden tofu with lemongrass", and the number of pupils choosing it doubled.|"Đậu hũ" thành "đậu hũ vàng giòn xào sả", và số học sinh chọn món này tăng gấp đôi.
Nobody complained, because nobody had lost anything.|Không ai phàn nàn, vì không ai mất gì.
The planet will not be saved by a menu, admittedly.|Phải thừa nhận một tờ thực đơn không cứu được trái đất.
Still, we make about a thousand decisions about meals every year, which is a good deal more often than we buy a car.|Dù vậy, mỗi năm ta quyết định khoảng một nghìn bữa ăn, nhiều hơn hẳn số lần mua ô tô.`, `
T|7|Transport causes most of the harm that food does to the climate.|F
T|16|Better descriptions made more pupils choose tofu.|T
T|-|The school saved money by serving less meat.|NG
D|4|Cattle produce ___ when they digest grass.|methane
D|10|Food that is ___ is an exception to the rule about transport.|flown
A|12|Why does the writer think that telling everyone to be vegetarian fails?|It demands too much|Vegetables are expensive|It is not scientifically true`);
dc5('noi-chuyen-la', 'connguoi', 'Nói chuyện với người lạ', `
Every morning, millions of people sit beside one another in silence.|Mỗi sáng, hàng triệu người ngồi cạnh nhau trong im lặng.
On buses and trains, we study our phones, our shoes or the back of somebody's head, and we assume that everyone else prefers it that way.|Trên xe buýt, tàu, ta nhìn điện thoại, đôi giày hay gáy ai đó, và cho rằng mọi người đều thích vậy.
A series of experiments suggests that we may be mistaken.|Một loạt thí nghiệm cho thấy có thể ta nhầm.
Commuters were divided into three groups.|Người đi làm được chia ba nhóm.
One was asked to talk to a stranger, another to sit alone quietly, and the third to do whatever they normally did.|Một nhóm được yêu cầu nói chuyện với người lạ, một nhóm ngồi yên một mình, nhóm thứ ba làm như thường lệ.
Before the journey, people predicted that the conversation would be the least pleasant option.|Trước chuyến đi, người ta đoán nói chuyện sẽ là lựa chọn ít dễ chịu nhất.
Afterwards, those who had talked reported the most enjoyable journeys of all.|Sau đó, nhóm nói chuyện lại báo là có chuyến đi vui nhất.
The same result was found on trains, on buses and in waiting rooms.|Kết quả tương tự ở trên tàu, xe buýt và phòng chờ.
The surprising thing is not that people are friendly but that we expect them not to be.|Điều bất ngờ không phải là người ta thân thiện, mà là ta tưởng họ không thân thiện.
Each passenger believes that they alone would like to chat, and so nobody begins.|Mỗi hành khách tin chỉ mình mình muốn trò chuyện, nên không ai mở lời.
There are limits, needless to say.|Dĩ nhiên cũng có giới hạn.
A person wearing headphones has answered the question before you ask it.|Người đeo tai nghe đã trả lời trước khi bạn hỏi.
In some cultures, silence is a form of respect, and talking would seem like an intrusion.|Ở vài nền văn hoá, im lặng là tôn trọng, còn nói chuyện bị xem là xâm phạm.
Women, moreover, may have good reasons to be cautious when a stranger starts a conversation.|Hơn nữa, phụ nữ có thể có lý do chính đáng để dè chừng khi người lạ bắt chuyện.
Within those limits, however, short exchanges seem to matter more than we realize.|Nhưng trong những giới hạn đó, vài câu trao đổi ngắn có vẻ quan trọng hơn ta tưởng.
Nobody is obliged to be charming before breakfast.|Không ai bị bắt phải duyên dáng trước bữa sáng.
People who chat with the person who sells them coffee tend to feel a stronger sense of belonging than those who merely pay and leave.|Người trò chuyện với người bán cà phê thường thấy mình thuộc về nơi đó hơn người chỉ trả tiền rồi đi.
Motorbike taxi drivers have known this for years.|Tài xế xe ôm biết điều này từ lâu.
Their passengers sit too close to pretend that nobody is there.|Khách của họ ngồi quá gần, không thể giả vờ như không có ai.
By the end of ten minutes, one of them has usually mentioned a daughter, a bad knee or the price of rice.|Sau mười phút, thường một trong hai người đã nhắc tới con gái, cái đầu gối đau hay giá gạo.`, `
T|5|People expected to enjoy talking to a stranger.|F
T|12|In some places, staying silent is considered polite.|T
T|-|The experiments were carried out by a bus company.|NG
D|11|People who wear ___ probably do not want to talk.|headphones
D|16|Chatting with a coffee seller gives people a stronger sense of ___.|belonging
A|9|Why does nobody start a conversation?|Each person thinks that others are not interested|It is against the rules|People are too tired`);
dc5('chuong-trinh-bo', 'suckhoe', 'Đơn thuốc: đi bộ', `
Dr. Ha keeps two pads of paper on her desk.|Bác sĩ Hà để hai xấp giấy trên bàn.
One is for medicine, and the other has nothing on it but a small drawing of a pair of shoes.|Một xấp để kê thuốc, xấp kia không có gì ngoài hình vẽ nhỏ một đôi giày.
Patients who are given a sheet from the second pad are expected to walk for thirty minutes a day and to have the paper signed by a neighbor.|Bệnh nhân nhận tờ từ xấp thứ hai phải đi bộ ba mươi phút mỗi ngày và nhờ hàng xóm ký vào giấy.
She started the scheme in despair.|Cô bắt đầu cách này trong lúc bất lực.
Year after year, she had told people with high blood pressure to exercise, and year after year they had nodded politely and done nothing.|Năm này qua năm khác, cô bảo người huyết áp cao tập thể dục, và họ gật đầu lịch sự rồi không làm gì.
"Advice is free, so people value it accordingly," she remarks. "A prescription looks serious."|"Lời khuyên miễn phí nên người ta coi nó đáng giá chừng đó," cô nhận xét. "Đơn thuốc thì trông nghiêm túc."
The signature proved to be the vital element, though not because it prevented cheating.|Chữ ký hoá ra là yếu tố then chốt, dù không phải vì nó chống gian lận.
In order to get it, patients had to knock on somebody's door, and many of those neighbors ended up putting on their own shoes.|Để có chữ ký, bệnh nhân phải gõ cửa nhà ai đó, và nhiều hàng xóm cuối cùng cũng xỏ giày đi cùng.
Within a year, there were nine walking groups in the district, only four of which had been started by patients.|Trong một năm, quận có chín nhóm đi bộ, chỉ bốn nhóm do bệnh nhân lập.
Dr. Ha is wary of exaggerating the results.|Bác sĩ Hà dè chừng việc phóng đại kết quả.
Blood pressure fell in most of those who continued, but people who continue are, by definition, the determined ones.|Huyết áp giảm ở phần lớn người kiên trì, nhưng người kiên trì vốn dĩ là người quyết tâm.
Nor has walking replaced medicine: she still uses the first pad far more often than the second.|Đi bộ cũng không thay thuốc: cô vẫn dùng xấp thứ nhất nhiều hơn hẳn xấp thứ hai.
About a third of her patients gave up within the first month, most of them blaming the heat.|Khoảng một phần ba bệnh nhân bỏ trong tháng đầu, đa số đổ cho trời nóng.
What has impressed her most cannot be measured with a machine.|Điều gây ấn tượng nhất với cô không đo bằng máy được.
Several elderly patients used to visit her every week with complaints that she could never quite identify.|Vài bệnh nhân lớn tuổi từng tới mỗi tuần với những than phiền cô không sao xác định được.
Since joining a group, they have more or less stopped coming.|Từ khi vào nhóm, họ gần như không tới nữa.
"I used to think that I was treating their hearts," she says. "In a sense, I suppose I was."|"Tôi từng nghĩ mình đang chữa tim cho họ," cô nói. "Theo một nghĩa nào đó, chắc đúng là vậy."`, `
T|7|Some neighbors began to walk as well.|T
T|11|Dr. Ha now prescribes walking more often than medicine.|F
T|-|Dr. Ha belongs to one of the walking groups herself.|NG
D|2|A ___ has to sign the paper.|neighbor
D|12|Most patients who gave up blamed the ___.|heat
A|15|What does the writer suggest about the elderly patients?|They had been lonely|They had been cheating|They had changed doctors`);
