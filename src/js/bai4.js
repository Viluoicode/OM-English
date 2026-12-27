// bai4.js: bài nghe và bài đọc giai đoạn 4. Tự viết, bối cảnh hư cấu. Cách ghi câu hỏi: xem đầu mg-radio.js
'use strict';
const ng = (...a) => baiMoi(4, 'nghe', ...a), dc4 = (...a) => baiMoi(4, 'doc', ...a);
// ---------- 14 bài nghe ----------
ng('bao-duong', 'dilai', 'Cầu đóng để sửa', `
Good morning, and here is your traffic update for Tuesday.|Chào buổi sáng, đây là bản tin giao thông thứ ba.
Lantern Bridge will be closed for repairs from nine o'clock tonight.|Cầu Lồng Đèn sẽ đóng để sửa từ chín giờ tối nay.
The work is expected to take five days, so the bridge should open again on Sunday evening.|Công việc dự kiến mất năm ngày, nên cầu sẽ mở lại vào tối chủ nhật.
If you usually cross the river there, you will need to use Market Bridge instead.|Nếu bạn thường qua sông ở đó, bạn cần đi cầu Chợ.
Please leave home at least twenty minutes earlier than usual, because long queues are likely.|Hãy ra khỏi nhà sớm hơn ít nhất hai mươi phút, vì có thể kẹt dài.
Motorbikes can also take the small ferry behind the fish market.|Xe máy cũng có thể đi chuyến phà nhỏ sau chợ cá.
The ferry normally costs ten thousand dong, but it will be free until the bridge is open.|Phà bình thường giá mười nghìn, nhưng sẽ miễn phí tới khi cầu mở.
Trucks are not allowed on the ferry for safety reasons.|Xe tải không được lên phà vì lý do an toàn.
Finally, drivers have asked why the repairs cannot be done during the school holidays.|Cuối cùng, tài xế hỏi sao không sửa vào kỳ nghỉ của học sinh.
Engineers say that the rainy season is coming, and the work must be finished before the river rises.|Kỹ sư nói mùa mưa sắp tới, phải xong trước khi nước sông dâng.
We'll be back with more news at eight.|Chúng tôi trở lại với tin tức lúc tám giờ.`, `
D|2|The repairs should take ___ days.|five
D|4|Drivers should leave home ___ minutes earlier.|twenty
D|5|The ferry is behind the ___.|fish market
A|6|How much does the ferry cost this week?|Nothing|Ten thousand dong|Twenty thousand dong
A|9|Why are the repairs being done now?|The river will rise soon|Schools are closed|Trucks damaged the bridge`);
ng('tour-lang-gom', 'vanhoa', 'Chuyến thăm làng gốm', `
Welcome, everyone, to the pottery village.|Chào mừng mọi người tới làng gốm.
My name is Marie, and I'll be your guide this morning.|Tôi là Marie, hướng dẫn viên sáng nay.
We'll start in the old workshop, where you can watch a pot being made by hand.|Ta bắt đầu ở xưởng cũ, nơi bạn xem người ta làm gốm bằng tay.
After that, you'll have forty minutes to make your own bowl.|Sau đó bạn có bốn mươi phút tự làm một cái tô.
Please take off any rings before you touch the clay, as they can get stuck.|Nhớ tháo nhẫn trước khi chạm đất sét vì dễ bị kẹt.
Your bowl won't be ready today, because it has to dry for a week.|Tô của bạn hôm nay chưa xong, vì phải phơi một tuần.
If you leave your address at the front desk, we'll post it to you.|Nếu bạn để lại địa chỉ ở quầy, chúng tôi sẽ gửi tới.
Lunch will be served in the garden at half past twelve.|Bữa trưa dọn ở vườn lúc mười hai giờ rưỡi.
There's a vegetarian menu as well, so just tell the cook.|Có cả thực đơn chay, cứ báo đầu bếp.
You may take photographs everywhere except the family temple.|Bạn được chụp hình mọi nơi trừ nhà thờ họ.
The bus back to town leaves at two, and it won't wait for anybody.|Xe về phố chạy lúc hai giờ và không đợi ai.
Are there any questions before we begin?|Có ai hỏi gì trước khi bắt đầu không?`, `
D|3|Visitors get ___ minutes to make a bowl.|forty
D|4|People should remove their ___.|rings
D|5|The bowl needs a ___ to dry.|week
A|6|How will visitors get their bowls?|By post|On the bus|At lunch
A|9|Where are photographs not allowed?|In the family temple|In the garden|In the old workshop`);
ng('thue-xe', 'dilai', 'Gọi điện thuê xe đạp', `
Good afternoon, Riverside Bikes. How can I help you?|Chào buổi chiều, Riverside Bikes xin nghe. Tôi giúp gì được?|priya
Hello, I'd like to rent some bicycles for this weekend, please.|Chào bạn, tôi muốn thuê xe đạp cuối tuần này.|brown
Certainly. How many do you need?|Được ạ. Ông cần mấy chiếc?|priya
Three, please: two for adults and one for a child of eight.|Ba chiếc: hai cho người lớn, một cho bé tám tuổi.|brown
That's fine. Adult bikes are sixty thousand a day, and children's bikes are half price.|Được ạ. Xe người lớn sáu mươi nghìn một ngày, xe trẻ em nửa giá.|priya
Are helmets included?|Có kèm nón bảo hiểm không?|brown
Yes, helmets and locks are free, but we charge a little for baskets.|Có, nón và khoá miễn phí, nhưng giỏ thì tính thêm chút.|priya
We won't need those. Do I have to leave my passport?|Chúng tôi không cần giỏ. Tôi có phải để lại hộ chiếu không?|brown
No, a photo of it is enough. We used to keep passports, but guests didn't like it.|Không, chụp hình là đủ. Trước đây chúng tôi giữ, nhưng khách không thích.|priya
Quite right. And what time do you close?|Đúng thế. Mấy giờ bên bạn đóng cửa?|brown
At six on Saturday, but five on Sunday, so please don't be late.|Thứ bảy sáu giờ, chủ nhật năm giờ, nên đừng về trễ nhé.|priya
Perfect. The name is Brown, and we'll come at about nine.|Tuyệt. Tên tôi là Brown, khoảng chín giờ chúng tôi tới.|brown`, `
D|3|The caller needs ___ bikes in total.|three
D|4|An adult bike costs ___ thousand dong a day.|sixty
A|6|What is NOT free?|Baskets|Helmets|Locks
A|8|What must the caller show?|A photo of his passport|His real passport|His hotel key
D|10|On Sunday the shop closes at ___.|five|5 pm|five o'clock`);
ng('thu-vien', 'giaoduc', 'Thư viện đổi giờ', `
Attention, please. This is a message for all library members.|Xin chú ý. Đây là thông báo cho mọi thành viên thư viện.
From next month, the library will stay open until ten in the evening on weekdays.|Từ tháng sau, thư viện mở tới mười giờ tối các ngày trong tuần.
The change was suggested by students, who find it hard to study at home.|Thay đổi này do học sinh đề nghị, vì khó học ở nhà.
On weekends, however, our hours will stay the same.|Tuy nhiên cuối tuần giờ giấc vẫn như cũ.
The second floor will become a silent area, so phone calls must be made outside.|Tầng hai thành khu yên lặng, nên phải ra ngoài nghe điện thoại.
If you want to talk in a group, you can book a meeting room for up to two hours.|Nếu muốn nói chuyện nhóm, bạn đặt được phòng họp tối đa hai tiếng.
Rooms can only be booked online, not at the desk.|Phòng chỉ đặt được trên mạng, không đặt ở quầy.
We are also looking for volunteers to read stories to children on Saturday mornings.|Chúng tôi cũng cần tình nguyện viên đọc truyện cho trẻ sáng thứ bảy.
You don't need any experience, but you should enjoy working with young people.|Bạn không cần kinh nghiệm, nhưng nên thích làm việc với trẻ.
Volunteers will be given a free library card for one year.|Tình nguyện viên được tặng thẻ thư viện miễn phí một năm.
To apply, please speak to Olu at the front desk before Friday.|Muốn đăng ký, hãy gặp Olu ở quầy trước thứ sáu.
Thank you for listening.|Cảm ơn đã lắng nghe.`, `
D|1|On weekdays the library will close at ___.|ten|10 pm|ten in the evening
A|2|Who suggested the change?|Students|Parents|Volunteers
A|6|How can members book a meeting room?|Online|At the front desk|By phone
D|7|Volunteers will read ___ to children.|stories
D|9|Volunteers receive a free library ___.|card`);
ng('thoi-tiet-bien', 'moitruong', 'Dự báo thời tiết miền biển', `
And now, the weather for the coast.|Và bây giờ là thời tiết vùng biển.
Today will be hot and sunny, with a high of thirty-four degrees.|Hôm nay nắng nóng, cao nhất ba mươi bốn độ.
Clouds will build up during the afternoon, but it should stay dry until midnight.|Mây tăng dần trong buổi chiều, nhưng trời khô tới nửa đêm.
Tomorrow is a different story.|Ngày mai thì khác hẳn.
A storm is moving in from the east, and strong winds are expected by lunchtime.|Một cơn bão đang vào từ phía đông, gió mạnh vào khoảng trưa.
Fishing boats have been told to return to the harbour tonight.|Tàu cá đã được báo quay về cảng tối nay.
If you live near the beach, bring in anything that could be blown away, such as chairs and plant pots.|Nếu ở gần biển, hãy cất những thứ dễ bay như ghế và chậu cây.
All boat trips to the islands have been cancelled for two days.|Mọi chuyến tàu ra đảo bị huỷ trong hai ngày.
People who have already bought tickets can get their money back at the port office.|Người đã mua vé có thể nhận lại tiền ở văn phòng cảng.
The storm will have passed by Thursday, although the sea will still be rough.|Bão sẽ qua trước thứ năm, dù biển vẫn động.
Swimming won't be safe before the weekend.|Trước cuối tuần thì tắm biển chưa an toàn.
Stay safe, and stay inside if you can.|Giữ an toàn và ở trong nhà nếu được.`, `
D|1|Today's highest temperature will be ___ degrees.|thirty-four
D|4|The storm is coming from the ___.|east
A|5|What must fishing boats do?|Return tonight|Leave tonight|Wait near the islands
D|8|Ticket holders can get a refund at the ___.|port office
A|10|When will it be safe to swim?|At the weekend|On Thursday|Tomorrow afternoon`);
ng('phong-van-dau-bep', 'anuong', 'Trò chuyện với chủ quán chay', `
Sofia, your vegetarian restaurant has just had its first birthday. Congratulations!|Sofia, quán chay của bạn vừa tròn một tuổi. Chúc mừng!|brown
Thank you! To be honest, I'm surprised that we survived.|Cảm ơn! Nói thật là tôi ngạc nhiên khi quán trụ được.|sofia
Why is that? Was it difficult at the beginning?|Sao vậy? Lúc đầu khó khăn hả?|brown
Very. For the first two months, we had more waiters than customers.|Rất khó. Hai tháng đầu, phục vụ còn đông hơn khách.|sofia
So what changed?|Vậy điều gì đã thay đổi?|brown
We stopped copying meat dishes and started cooking what my grandmother used to make.|Chúng tôi thôi bắt chước món mặn và nấu những món bà tôi từng làm.|sofia
And people liked it?|Và mọi người thích?|brown
They loved it. Our mushroom soup is now ordered by almost every table.|Mê luôn. Giờ gần như bàn nào cũng gọi canh nấm.|sofia
Where do you buy your vegetables?|Bạn mua rau ở đâu?|brown
From six small farms outside the city. If the farmers have a bad week, we simply change the menu.|Từ sáu nông trại nhỏ ngoài thành phố. Tuần nào họ thất mùa thì chúng tôi đổi thực đơn.|sofia
Do you plan to open a second restaurant?|Bạn định mở quán thứ hai không?|brown
Not yet. I'd rather write a cookbook first, so that people can try the recipes at home.|Chưa. Tôi muốn viết sách nấu ăn trước, để mọi người thử ở nhà.|sofia`, `
A|3|What was the problem at first?|There were few customers|There were few waiters|The food was too expensive
D|5|The new menu is based on dishes made by Sofia's ___.|grandmother
D|7|The most popular dish is the ___ soup.|mushroom
D|9|The vegetables come from ___ farms.|six
A|11|What does Sofia want to do next?|Write a cookbook|Open another restaurant|Buy a farm`);
ng('cho-dem', 'vanhoa', 'Chợ đêm dời chỗ', `
Here's some news for anyone who loves the night market.|Đây là tin cho ai mê chợ đêm.
After twelve years on Station Street, the market is moving to the old bus park by the river.|Sau mười hai năm ở đường Nhà Ga, chợ dời tới bến xe cũ bên sông.
The council says that the street has become too narrow for the number of visitors.|Chính quyền nói con đường đã quá hẹp so với lượng khách.
The new site is twice as large, and it has something the old one never had: public toilets.|Chỗ mới rộng gấp đôi, và có thứ chỗ cũ chưa từng có: nhà vệ sinh công cộng.
Not everybody is happy, though.|Nhưng không phải ai cũng vui.
Some sellers are worried that their regular customers won't follow them.|Một số người bán lo khách quen không đi theo.
Others say that the rent will be higher, although this hasn't been confirmed.|Người khác nói tiền thuê sẽ cao hơn, dù chưa được xác nhận.
To help people find the new market, a free shuttle bus will run from Station Street every fifteen minutes.|Để giúp mọi người tìm chợ mới, xe miễn phí chạy từ đường Nhà Ga mỗi mười lăm phút.
The bus service will only last for the first month.|Tuyến xe chỉ kéo dài tháng đầu.
The new market opens on the third of May, with live music and a cooking competition.|Chợ mới mở ngày ba tháng năm, có nhạc sống và thi nấu ăn.
Get there early if you want a seat.|Muốn có chỗ ngồi thì tới sớm nhé.`, `
D|1|The market has been on Station Street for ___ years.|twelve
A|2|Why is the market moving?|The street is too narrow|The rent is too high|The buildings are old
D|3|The new site has public ___.|toilets
A|6|What has not been confirmed?|A higher rent|The opening date|The free bus
D|7|A free bus leaves every ___ minutes.|fifteen`);
ng('ngu-ngon', 'suckhoe', 'Lời khuyên để ngủ ngon', `
Welcome back to Healthy Living. Today, Doctor Priya answers your questions about sleep.|Chào mừng trở lại Sống Khoẻ. Hôm nay bác sĩ Priya trả lời câu hỏi về giấc ngủ.|emma
Thank you, Emma. The most common question is, how can I fall asleep faster?|Cảm ơn Emma. Câu hỏi phổ biến nhất là làm sao ngủ nhanh hơn?|priya
And what do you tell people?|Và chị khuyên mọi người thế nào?|emma
First, keep the same bedtime, even at weekends. Your body loves a routine.|Trước hết, giữ giờ ngủ cố định, kể cả cuối tuần. Cơ thể thích đều đặn.|priya
What about coffee?|Còn cà phê thì sao?|emma
I'd stop drinking it after lunch. Coffee can stay in your body for many hours.|Tôi sẽ ngưng uống sau bữa trưa. Cà phê có thể ở trong người nhiều giờ.|priya
I always check my phone in bed. Is that bad?|Tôi luôn xem điện thoại trên giường. Vậy có hại không?|emma
If you leave it in another room, you'll probably sleep better. Buy a cheap alarm clock instead.|Nếu để ở phòng khác, chắc bạn sẽ ngủ ngon hơn. Mua đồng hồ báo thức rẻ thay vào.|priya
And if I still can't sleep?|Nếu vẫn không ngủ được thì sao?|emma
Don't lie there and worry. Get up, read something boring, and go back when you're tired.|Đừng nằm đó mà lo. Dậy, đọc gì đó chán chán, rồi quay lại khi buồn ngủ.|priya
When should people see a doctor?|Khi nào nên đi khám?|emma
If the problem lasts longer than a month, please don't ignore it.|Nếu kéo dài hơn một tháng, đừng bỏ qua.|priya`, `
A|3|What should people do at weekends?|Keep the same bedtime|Sleep later|Go to bed earlier
D|5|Doctor Priya would not drink coffee after ___.|lunch
D|7|She suggests buying an ___.|alarm clock
A|9|What should you do if you cannot sleep?|Read something boring|Stay in bed|Listen to music
D|11|See a doctor if the problem lasts longer than a ___.|month`);
ng('tuyen-nguoi', 'congviec', 'Tin tuyển người ở khách sạn', `
Are you looking for a job this summer? Then listen carefully.|Bạn đang tìm việc mùa hè này? Vậy hãy nghe kỹ.
The Lotus Hotel is hiring fifteen new members of staff.|Khách sạn Hoa Sen đang tuyển mười lăm nhân viên mới.
Most of the jobs are in the restaurant, but two people are also needed at the front desk.|Phần lớn việc ở nhà hàng, nhưng cũng cần hai người ở quầy lễ tân.
You don't need a degree, although you must be able to hold a simple conversation in English.|Không cần bằng đại học, nhưng phải trò chuyện đơn giản được bằng tiếng Anh.
Training is paid, and it lasts for ten days.|Thời gian đào tạo có trả lương, kéo dài mười ngày.
All staff are given free meals and a uniform.|Mọi nhân viên được ăn miễn phí và phát đồng phục.
Unfortunately, the hotel can't offer accommodation this year.|Tiếc là năm nay khách sạn không lo được chỗ ở.
If you work until the end of August, you'll receive an extra month's pay.|Nếu làm tới cuối tháng tám, bạn được thêm một tháng lương.
To apply, send a short video of yourself, no longer than two minutes, to the hotel's website.|Để ứng tuyển, gửi video ngắn về bạn, không quá hai phút, tới trang của khách sạn.
Please don't send a photo or a long letter.|Đừng gửi ảnh hay thư dài.
Interviews will be held on the first weekend of June.|Phỏng vấn diễn ra cuối tuần đầu tháng sáu.
Good luck!|Chúc may mắn!`, `
D|1|The hotel needs ___ new workers.|fifteen
A|3|What do workers need?|Basic English|A degree|Hotel experience
D|4|Training lasts for ___ days.|ten
A|6|What does the hotel not provide?|A place to live|Meals|A uniform
D|8|Applicants should send a short ___.|video`);
ng('ve-bao-tang', 'vanhoa', 'Thông báo ở bảo tàng', `
Ladies and gentlemen, welcome to the Museum of Everyday Life.|Kính thưa quý khách, chào mừng tới Bảo tàng Đời Sống.
Our main exhibition this season is called Street Voices.|Triển lãm chính mùa này tên là Tiếng Rao Đường Phố.
It tells the story of street sellers through sound recordings and old photographs.|Nó kể chuyện người bán rong qua bản ghi âm và ảnh cũ.
The recordings were made by local teenagers, who interviewed their own grandparents.|Các bản ghi do thiếu niên địa phương thực hiện, phỏng vấn chính ông bà mình.
You'll find the exhibition on the third floor, next to the cafe.|Triển lãm ở tầng ba, cạnh quán cà phê.
The lift is being repaired today, so please use the stairs near the entrance.|Thang máy đang sửa hôm nay, xin dùng cầu thang gần lối vào.
Visitors who can't use the stairs should ask a member of staff in a green shirt.|Khách không đi thang bộ được xin hỏi nhân viên áo xanh lá.
Large bags must be left in the lockers, which take a ten thousand dong note.|Túi lớn phải gửi ở tủ khoá, dùng tờ mười nghìn.
Don't worry, you'll get the money back.|Đừng lo, bạn sẽ được nhận lại tiền.
At three o'clock there will be a free talk by the photographer.|Lúc ba giờ có buổi nói chuyện miễn phí của nhiếp ảnh gia.
Seats are limited to thirty, so please arrive early.|Chỉ có ba mươi chỗ, nên xin tới sớm.
We hope you enjoy your visit.|Chúc quý khách tham quan vui vẻ.`, `
A|3|Who made the recordings?|Teenagers|Street sellers|Photographers
D|4|The exhibition is next to the ___.|cafe
D|5|Today the ___ is being repaired.|lift|elevator
A|8|What is true about the lockers?|Your money is returned|They are free of coins and notes|They are only for staff
D|10|There are ___ seats for the talk.|thirty`);
ng('ban-ve-do-nhua', 'moitruong', 'Hai sinh viên bàn dự án', `
So, Kenji, have you decided what our project should be about?|Kenji, bạn quyết định dự án của mình về gì chưa?|emma
I think we should look at plastic cups in the university cafe.|Tôi nghĩ nên tìm hiểu ly nhựa ở quán cà phê trong trường.|kenji
Good idea. How would we collect the information?|Ý hay. Mình thu thập thông tin thế nào?|emma
We could count the cups in the bins at the end of each day.|Mình có thể đếm ly trong thùng rác cuối mỗi ngày.|kenji
That sounds a bit dirty! Wouldn't it be easier to ask the cafe how many they buy?|Nghe hơi dơ! Hỏi quán mua bao nhiêu ly chẳng dễ hơn sao?|emma
You're right. I'll email the manager tonight.|Bạn nói đúng. Tối nay tôi gửi thư cho quản lý.|kenji
And I'll write some questions for the students. Would twenty be too many?|Còn tôi viết câu hỏi cho sinh viên. Hai mươi câu có nhiều quá không?|emma
Definitely. If it takes longer than three minutes, nobody will finish it. Let's say eight.|Chắc chắn. Quá ba phút thì không ai làm hết. Tám câu thôi.|kenji
Fine. When do we have to hand in the report?|Được. Khi nào phải nộp báo cáo?|emma
On the twentieth, but the professor wants to see a plan by Monday.|Ngày hai mươi, nhưng giáo sư muốn xem kế hoạch trước thứ hai.|kenji
Then let's meet on Saturday. The library is always full, so how about my place?|Vậy thứ bảy gặp nhé. Thư viện lúc nào cũng đông, hay qua chỗ tôi?|emma
Great. I'll bring the snacks, in paper bags, of course!|Tuyệt. Tôi mang đồ ăn vặt, đựng túi giấy, dĩ nhiên rồi!|kenji`, `
N|5|Who will write to the cafe manager?|Emma;Kenji;The professor|1
N|6|Who will write the questions?|Emma;Kenji;The professor|0
D|7|There will be ___ questions for students.|eight
D|9|They must show a plan by ___.|Monday
A|10|Where will they meet on Saturday?|At Emma's place|In the library|In the cafe`);
ng('dien-thoai-cu', 'congnghe', 'Đổi điện thoại cũ', `
Do you have an old phone lying in a drawer?|Bạn có điện thoại cũ nằm trong ngăn kéo không?
A new project in our city wants to give it a second life.|Một dự án mới ở thành phố muốn cho nó cuộc đời thứ hai.
It's called Phone Again, and it was started by three engineering students.|Dự án tên là Phone Again, do ba sinh viên kỹ thuật lập ra.
They repair old phones and give them to children who live far from a school.|Họ sửa điện thoại cũ và tặng trẻ em sống xa trường.
The phones are loaded with books, lessons and a dictionary that works without the internet.|Máy được cài sách, bài học và từ điển dùng không cần mạng.
So far, more than nine hundred phones have been given away.|Tới nay hơn chín trăm chiếc đã được tặng.
If a phone is too broken to repair, its parts are used to fix others.|Nếu máy hỏng nặng, linh kiện được dùng sửa máy khác.
Before you donate, remember to delete your photos and remove the SIM card.|Trước khi tặng, nhớ xoá ảnh và tháo thẻ SIM.
You can leave your phone in the blue boxes outside any post office.|Bạn có thể bỏ điện thoại vào thùng xanh dương trước mọi bưu điện.
Chargers are needed even more than phones, so please don't throw those away either.|Đồ sạc còn thiếu hơn điện thoại, nên cũng đừng vứt đi.
The students say that their biggest problem isn't money but time.|Các sinh viên nói vấn đề lớn nhất không phải tiền mà là thời gian.
They'd love some help on Sunday afternoons.|Họ rất mong có người phụ chiều chủ nhật.`, `
D|2|The project was started by three ___ students.|engineering
A|4|What can the children do without the internet?|Use a dictionary|Make video calls|Send photos
D|7|Before donating, people should remove the ___.|SIM card
A|9|What does the project need most?|Chargers|Phones|Post offices
D|10|The students' biggest problem is ___.|time`);
ng('chuyen-nha', 'nhacua', 'Hỏi thuê căn hộ', `
Hello, I'm calling about the apartment on Garden Lane. Is it still available?|Chào chị, tôi gọi về căn hộ ở hẻm Vườn. Còn trống không?|jack
Yes, it is. It's on the fourth floor, with one bedroom and a small balcony.|Còn. Tầng bốn, một phòng ngủ và ban công nhỏ.|marie
Is there a lift?|Có thang máy không?|jack
I'm afraid not, but the view makes up for it.|Tiếc là không, nhưng cảnh đẹp bù lại.|marie
How much is the rent?|Tiền thuê bao nhiêu?|jack
Six million a month. That includes water, but not electricity.|Sáu triệu một tháng. Gồm tiền nước, không gồm điện.|marie
And would I have to pay anything in advance?|Tôi có phải trả trước gì không?|jack
One month's rent, which you'll get back if nothing is damaged.|Một tháng tiền nhà, trả lại nếu không hư gì.|marie
That sounds fair. I play the guitar. Would that be a problem?|Nghe hợp lý. Tôi chơi ghi-ta. Có sao không?|jack
Not before nine in the evening. The neighbour downstairs has a new baby.|Trước chín giờ tối thì không sao. Hàng xóm tầng dưới có em bé.|marie
I understand. Could I see it tomorrow?|Tôi hiểu. Mai tôi xem được không?|jack
Tomorrow is difficult. If you're free on Thursday, come at four and I'll show you around.|Mai thì khó. Nếu thứ năm bạn rảnh, bốn giờ tới tôi dẫn xem.|marie`, `
D|1|The apartment is on the ___ floor.|fourth|4th
A|5|What does the rent include?|Water|Electricity|The internet
D|5|The rent is ___ million dong a month.|six
A|9|Why should Jack be quiet at night?|A neighbor has a baby|Marie goes to bed early|The walls are thin
D|11|Jack can see the apartment on ___.|Thursday`);
ng('chay-bo', 'suckhoe', 'Giải chạy từ thiện', `
Hello, runners! Here is some important information before Sunday's race.|Chào các bạn chạy bộ! Đây là thông tin quan trọng trước giải chủ nhật.
There are two distances this year: five kilometers and twelve kilometers.|Năm nay có hai cự ly: năm và mười hai cây số.
The longer race starts first, at half past five, while the air is still cool.|Cự ly dài xuất phát trước, lúc năm rưỡi, khi trời còn mát.
Everyone else will start one hour later.|Những người còn lại xuất phát trễ hơn một tiếng.
Please collect your number on Saturday, because the desk will be closed on the day.|Hãy lấy số vào thứ bảy, vì hôm chạy quầy đóng.
There will be water every two kilometers, but we won't use plastic bottles.|Cứ hai cây số có nước, nhưng không dùng chai nhựa.
Bring your own cup, or buy one from us for a small price.|Hãy mang ly riêng, hoặc mua của chúng tôi với giá nhỏ.
Parking near the lake is limited, so come by bus or by bicycle if you can.|Chỗ đậu xe gần hồ có hạn, nên đi xe buýt hoặc xe đạp nếu được.
All the money will be used to build a swimming pool for a children's hospital.|Toàn bộ tiền dùng để xây hồ bơi cho bệnh viện nhi.
Last year we raised enough for a playground, and the children still talk about it.|Năm ngoái đủ xây sân chơi, bọn trẻ vẫn còn nhắc.
If you feel unwell during the race, stop and raise your hand.|Nếu thấy mệt khi chạy, hãy dừng lại và giơ tay.
A nurse on a bicycle will reach you within minutes.|Y tá đi xe đạp sẽ tới trong vài phút.`, `
D|1|The longer race is ___ kilometers.|twelve
D|4|Runners must collect their numbers on ___.|Saturday
A|6|What should runners bring?|A cup|A plastic bottle|Their own number
A|8|What will this year's money pay for?|A swimming pool|A playground|A new hospital
D|11|Help will come from a ___ on a bicycle.|nurse`);
// ---------- 14 bài đọc ----------
dc4('quan-sach', 'vanhoa', 'Tiệm sách không có giá', `
At the end of a quiet lane in the old town, there is a bookshop where nothing has a price.|Cuối con hẻm yên tĩnh ở phố cổ có một tiệm sách không món nào có giá.
Customers take the book they want and leave whatever they think is fair in a wooden box.|Khách lấy cuốn mình muốn và bỏ số tiền họ thấy hợp lý vào hộp gỗ.
The shop was opened four years ago by Mr. Tam, a retired bus driver who had collected books all his life.|Tiệm được mở bốn năm trước bởi ông Tám, tài xế xe buýt về hưu sưu tầm sách cả đời.
When he moved to a smaller house, he had to choose between selling his collection and sharing it.|Khi dọn sang nhà nhỏ hơn, ông phải chọn giữa bán bộ sưu tập hoặc chia sẻ nó.
Many of his friends warned him that people would simply steal the books.|Nhiều bạn bè cảnh báo người ta sẽ lấy trộm sách.
In fact, the opposite happened.|Thực ra điều ngược lại đã xảy ra.
Visitors began to bring books of their own, and the shop now has more titles than on its first day.|Khách bắt đầu mang sách của mình tới, giờ tiệm có nhiều đầu sách hơn ngày đầu.
Some people pay nothing, but others leave far more than a new book would cost.|Có người không trả gì, nhưng người khác để lại nhiều hơn giá sách mới.
Mr. Tam does not count the money until the end of the month.|Ông Tám chỉ đếm tiền vào cuối tháng.
He uses it to pay for electricity and tea, and gives the rest to a school in the mountains.|Ông dùng trả tiền điện và trà, phần còn lại tặng một trường miền núi.
The shop has one strict rule: no phones.|Tiệm có một quy tắc nghiêm: không điện thoại.
If a phone rings, its owner has to read a poem aloud to everyone in the room.|Nếu điện thoại reo, chủ máy phải đọc to một bài thơ cho cả phòng.
According to Mr. Tam, this has happened eleven times, and nobody has ever refused.|Theo ông Tám, chuyện này xảy ra mười một lần và chưa ai từ chối.
He says that he used to carry people from one place to another, and that books allow him to keep doing it.|Ông nói trước đây ông chở người từ nơi này tới nơi khác, và sách giúp ông làm tiếp việc đó.`, `
T|2|Mr. Tam used to drive a bus.|T
T|6|The shop has fewer books than when it opened.|F
T|-|Mr. Tam sells books on the internet.|NG
D|9|Part of the money goes to a school in the ___.|mountains
D|11|If a phone rings, its owner must read a ___.|poem
A|4|What did his friends expect?|People would steal the books|Nobody would come|The house would be too small`);
dc4('xe-buyt-dien', 'dilai', 'Xe buýt điện chạy thử', `
Ten electric buses began running through the city center on Monday as part of a six-month trial.|Mười xe buýt điện bắt đầu chạy qua trung tâm hôm thứ hai, trong đợt thử sáu tháng.
The buses are smaller than the old ones, which means that they can use narrow streets.|Xe nhỏ hơn xe cũ, nên đi được đường hẹp.
They are also much quieter, and this has already caused an unexpected problem.|Chúng cũng êm hơn nhiều, và điều này đã gây ra một vấn đề bất ngờ.
Several people stepped into the road because they did not hear the bus coming.|Vài người bước xuống đường vì không nghe tiếng xe tới.
Nobody was hurt, but the company has decided to add a soft bell to each vehicle.|Không ai bị thương, nhưng công ty quyết định gắn chuông nhẹ vào mỗi xe.
Each bus can travel for about one hundred and fifty kilometers before it needs to be charged.|Mỗi xe chạy khoảng một trăm năm mươi cây số thì cần sạc.
Charging takes place at night, when electricity is cheaper.|Việc sạc diễn ra ban đêm, khi điện rẻ hơn.
Tickets cost the same as on ordinary buses, and students travel for half price.|Vé bằng giá xe thường, học sinh sinh viên đi nửa giá.
Drivers had to complete a two-week course before they were allowed to use the new vehicles.|Tài xế phải học khoá hai tuần trước khi được lái xe mới.
One of them, Mrs. Hoa, says that her back no longer hurts at the end of the day.|Một trong số họ, bà Hoa, nói lưng bà không còn đau cuối ngày.
Not all passengers are satisfied, however.|Tuy nhiên không phải hành khách nào cũng hài lòng.
There are fewer seats, so many people have to stand during rush hour.|Có ít ghế hơn, nên nhiều người phải đứng giờ cao điểm.
If the trial is successful, forty more buses will be bought next year.|Nếu đợt thử thành công, năm sau sẽ mua thêm bốn mươi xe.
The city will ask passengers for their opinions before it makes a final decision.|Thành phố sẽ hỏi ý kiến hành khách trước khi quyết định cuối cùng.`, `
T|1|The new buses are larger than the old ones.|F
T|7|Students pay less than other passengers.|T
T|-|The new buses were made in Vietnam.|NG
D|4|A soft ___ will be added to each bus.|bell
D|6|The buses are charged at ___.|night
A|11|Why are some passengers unhappy?|There are not enough seats|The tickets are expensive|The buses are noisy`);
dc4('vuon-san-thuong', 'moitruong', 'Vườn rau trên sân thượng', `
Five years ago, the roof of the Sunrise apartment building was used only for drying clothes.|Năm năm trước, sân thượng chung cư Bình Minh chỉ để phơi đồ.
Today it is covered with tomatoes, herbs and climbing beans.|Hôm nay nó phủ đầy cà chua, rau thơm và đậu leo.
The garden was the idea of a nurse called Lien, who wanted her children to know where food comes from.|Khu vườn là ý tưởng của y tá tên Liên, muốn các con biết thức ăn từ đâu ra.
At first, the owner of the building refused, because he was afraid that the roof would leak.|Ban đầu chủ toà nhà từ chối vì sợ sân thượng bị dột.
Lien asked an engineer to check it, and then promised to use light plastic boxes instead of heavy pots.|Liên nhờ kỹ sư kiểm tra, rồi hứa dùng thùng nhựa nhẹ thay cho chậu nặng.
The boxes had been thrown away by a fish market, so they cost her nothing.|Những thùng này do chợ cá vứt bỏ nên không tốn đồng nào.
Now twenty-two families share the work.|Giờ hai mươi hai gia đình chia nhau công việc.
Each family waters the plants one day a month and can take home whatever is ripe on that day.|Mỗi nhà tưới cây một ngày mỗi tháng và được mang về những gì chín hôm đó.
The garden has changed more than people's diets.|Khu vườn thay đổi nhiều hơn là bữa ăn.
Before it was planted, most neighbors had never spoken to each other.|Trước khi có vườn, phần lớn hàng xóm chưa từng nói chuyện với nhau.
Now they hold a dinner on the roof every full moon.|Giờ họ ăn tối trên sân thượng mỗi đêm rằm.
The building is also cooler, since the plants protect the top floor from the sun.|Toà nhà cũng mát hơn, vì cây che nắng cho tầng trên cùng.
Residents there say that they use their air conditioners less often.|Người ở đó nói họ ít dùng máy lạnh hơn.
Lien has been invited to help three other buildings, but she always gives the same advice: start small, and start with herbs.|Liên được mời giúp ba toà nhà khác, nhưng luôn khuyên một câu: bắt đầu nhỏ, và bắt đầu bằng rau thơm.`, `
T|3|The owner agreed to the garden immediately.|F
T|5|Lien got the boxes for free.|T
T|-|Lien sells some of the vegetables.|NG
D|6|___ families take care of the garden.|twenty-two
D|10|The neighbors have dinner together every ___.|full moon
A|11|Why is the building cooler now?|Plants block the sun|There are more air conditioners|The roof is painted white`);
dc4('truong-khong-bai-tap', 'giaoduc', 'Trường thử bỏ bài tập về nhà', `
A primary school on the edge of the city has stopped giving homework to its youngest pupils.|Một trường tiểu học ở rìa thành phố đã thôi giao bài tập về nhà cho học sinh nhỏ nhất.
Instead, children are asked to do one useful thing at home every evening.|Thay vào đó, mỗi tối các em làm một việc có ích ở nhà.
They might wash the dishes, water a plant or teach a grandparent a new word.|Các em có thể rửa chén, tưới cây hay dạy ông bà một từ mới.
The next morning, they spend ten minutes telling their classmates about it.|Sáng hôm sau, các em dành mười phút kể cho bạn cùng lớp.
The head teacher, Mrs. Thu, had noticed that many children were coming to school tired.|Hiệu trưởng, cô Thu, để ý nhiều em tới trường mệt mỏi.
Some of them had been doing exercises until ten at night.|Có em làm bài tập tới mười giờ đêm.
She was convinced that they would learn more if they slept better.|Cô tin chắc các em sẽ học tốt hơn nếu ngủ ngon hơn.
Parents were divided when the plan was announced.|Phụ huynh chia hai phe khi kế hoạch được công bố.
Some were delighted, while others worried that their children would fall behind.|Có người vui mừng, có người lo con bị tụt lại.
The school therefore agreed to test every pupil at the start and at the end of the year.|Vì vậy trường đồng ý kiểm tra mọi học sinh đầu năm và cuối năm.
The results surprised even Mrs. Thu.|Kết quả làm chính cô Thu ngạc nhiên.
Reading scores had improved, and math scores had stayed the same.|Điểm đọc tăng, còn điểm toán giữ nguyên.
Teachers also reported that shy children were speaking more confidently.|Giáo viên cũng cho biết các em nhút nhát nói tự tin hơn.
The older classes still have homework, but they have asked whether they can join the experiment.|Các lớp lớn vẫn có bài tập, nhưng đã hỏi liệu có được tham gia không.
Mrs. Thu says that she will consider it if their parents agree.|Cô Thu nói sẽ cân nhắc nếu phụ huynh đồng ý.`, `
T|0|No pupil at the school has homework now.|F
T|5|Some children used to study until late at night.|T
T|-|Other schools have copied the plan.|NG
D|11|___ scores got better during the year.|reading
D|3|Pupils talk about their activity for ___ minutes.|ten
A|12|What change did teachers notice in shy children?|They spoke with more confidence|They arrived earlier|They wrote more`);
dc4('ca-phe-robot', 'congnghe', 'Quán cà phê có robot', `
When a cafe near the university bought a robot to carry drinks, its owner expected to save money.|Khi một quán cà phê gần trường đại học mua robot bưng nước, chủ quán mong tiết kiệm tiền.
Two years later, he employs more people than he did before.|Hai năm sau, anh thuê nhiều người hơn trước.
The robot, which customers have named Bento, looks like a small cupboard with a smiling face.|Con robot, được khách đặt tên Bento, trông như cái tủ nhỏ có mặt cười.
It can carry four trays at once, and it never forgets an order.|Nó bưng được bốn khay một lúc và không bao giờ quên món.
However, it cannot climb stairs, and it stops whenever a cat walks in front of it.|Tuy nhiên nó không leo cầu thang được và dừng lại mỗi khi có mèo đi ngang.
Since the cafe has three cats, this happens rather often.|Vì quán có ba con mèo, chuyện này khá thường xuyên.
What the owner had not expected was the number of visitors.|Điều chủ quán không ngờ là lượng khách.
Families began to come from other districts so that their children could see Bento.|Nhiều gia đình từ quận khác tới để con được xem Bento.
The cafe became so busy that four new waiters had to be hired.|Quán đông tới mức phải thuê thêm bốn phục vụ.
Because the robot does the carrying, the waiters have more time to talk to customers.|Vì robot lo bưng bê, phục vụ có nhiều thời gian trò chuyện với khách hơn.
One of them, a student called Minh, says that his job has become more interesting.|Một người trong số họ, sinh viên tên Minh, nói việc của mình thú vị hơn.
He was worried about being replaced, but now he thinks that people come for the robot and return for the staff.|Anh từng lo bị thay thế, nhưng giờ nghĩ khách tới vì robot và quay lại vì nhân viên.
The owner agrees, and he has no plans to buy a second one.|Chủ quán đồng ý và không định mua con thứ hai.
"One Bento is a friend," he says. "Two would be a machine."|"Một Bento là bạn," anh nói. "Hai con thì thành máy móc."`, `
T|1|The cafe has fewer workers than before.|F
T|11|Minh was once afraid of losing his job.|T
T|-|Bento was very expensive.|NG
D|3|Bento can carry four ___ at the same time.|trays
D|4|Bento stops when a ___ is in its way.|cat
A|7|Why did families visit the cafe?|To see the robot|To play with the cats|To meet students`);
dc4('ngu-trua', 'suckhoe', 'Công ty cho ngủ trưa', `
At one o'clock every afternoon, the lights go out in the office of a small design company.|Một giờ mỗi chiều, đèn tắt trong văn phòng một công ty thiết kế nhỏ.
Nobody complains, because this is nap time.|Không ai phàn nàn, vì đây là giờ ngủ trưa.
For twenty-five minutes, all thirty employees are allowed to sleep, read or simply close their eyes.|Trong hai mươi lăm phút, cả ba mươi nhân viên được ngủ, đọc sách hoặc nhắm mắt.
Meetings and phone calls are forbidden.|Họp và gọi điện bị cấm.
The idea came from the director, Mr. Long, who had once fallen asleep in front of an important client.|Ý tưởng đến từ giám đốc, anh Long, người từng ngủ gục trước một khách hàng quan trọng.
He was embarrassed, but the client laughed and told him that short naps were common in her own office.|Anh xấu hổ, nhưng khách cười và nói ngủ trưa ngắn là chuyện thường ở văn phòng chị.
The company bought folding beds, which are kept under the desks, and thick curtains for the windows.|Công ty mua giường xếp để dưới bàn và rèm dày cho cửa sổ.
It was not an immediate success.|Nó không thành công ngay.
During the first week, people were too shy to lie down next to their colleagues.|Tuần đầu, mọi người ngại nằm cạnh đồng nghiệp.
The problem was solved when Mr. Long began to snore.|Vấn đề được giải quyết khi anh Long bắt đầu ngáy.
Since then, staff have made fewer mistakes in the afternoon, and they drink less coffee.|Từ đó nhân viên ít mắc lỗi buổi chiều hơn và uống ít cà phê hơn.
The working day has become slightly longer, as everyone now leaves at half past five instead of five.|Ngày làm việc dài hơn chút, vì giờ mọi người về lúc năm rưỡi thay vì năm giờ.
Only two people voted against the change.|Chỉ hai người bỏ phiếu chống.
Doctors generally advise people to keep naps short, since a long sleep in the afternoon can make it harder to sleep at night.|Bác sĩ thường khuyên ngủ trưa ngắn, vì ngủ dài buổi chiều có thể khó ngủ ban đêm.`, `
T|3|People can hold meetings during nap time.|F
T|10|Employees now drink less coffee.|T
T|-|Mr. Long's client visited the new office.|NG
D|6|The beds are kept under the ___.|desks
D|12|___ people did not want the change.|two
A|13|Why should naps be short?|Long naps can disturb sleep at night|Long naps cost the company money|Short naps stop people snoring`);
dc4('lang-khong-rac', 'moitruong', 'Hòn đảo đổi rác lấy vé', `
Visitors to Coral Island receive an unusual gift when they get off the boat: an empty bag.|Khách tới đảo San Hô nhận món quà lạ khi xuống tàu: một cái túi rỗng.
They are asked to fill it with rubbish before they leave.|Họ được nhờ nhặt đầy rác trước khi rời đi.
Anyone who returns a full bag gets a free ticket for the boat home.|Ai trả túi đầy được vé tàu về miễn phí.
The plan was created by local fishermen, who were catching more plastic than fish.|Kế hoạch do ngư dân địa phương nghĩ ra, khi họ kéo lên nhiều nhựa hơn cá.
Much of the rubbish is not dropped by tourists at all.|Phần lớn rác hoàn toàn không do du khách vứt.
It is carried to the island by the sea, especially after storms.|Nó được biển đưa vào đảo, nhất là sau bão.
In the first year, visitors collected so many bottles that the islanders did not know where to put them.|Năm đầu, khách nhặt nhiều chai tới mức dân đảo không biết để đâu.
A teacher suggested using the bottles to build a wall for the school garden.|Một giáo viên gợi ý dùng chai xây tường cho vườn trường.
The wall is now one of the most photographed places on the island.|Bức tường giờ là một trong những nơi được chụp ảnh nhiều nhất đảo.
Other materials are sorted and taken to the mainland once a week.|Vật liệu khác được phân loại và chở vào đất liền mỗi tuần một lần.
Hotels have joined in by replacing small plastic bottles with large glass ones.|Khách sạn cũng tham gia, thay chai nhựa nhỏ bằng chai thuỷ tinh lớn.
The free tickets cost the boat company money, but it has more passengers than ever.|Vé miễn phí làm hãng tàu tốn tiền, nhưng hãng đông khách hơn bao giờ hết.
Scientists who visited last spring found that young coral was growing again near the harbor.|Các nhà khoa học tới mùa xuân rồi thấy san hô non mọc lại gần cảng.
The fishermen say that they are proud, but that the real answer is to stop making so much plastic in the first place.|Ngư dân nói họ tự hào, nhưng giải pháp thật sự là đừng làm ra nhiều nhựa như vậy ngay từ đầu.`, `
T|4|Tourists drop most of the rubbish on the island.|F
T|9|Some materials leave the island every week.|T
T|-|The island has only one school.|NG
D|7|A wall was built for the school ___.|garden
D|10|Hotels now use bottles made of ___.|glass
A|2|How can visitors get a free ticket?|By returning a full bag|By staying in a hotel|By taking photographs`);
dc4('nghe-sua-dong-ho', 'congviec', 'Người thợ đồng hồ cuối phố', `
Mr. Bao has repaired watches on the same corner for forty-one years.|Ông Bảo sửa đồng hồ ở cùng một góc phố bốn mươi mốt năm.
His workshop is a glass box no larger than a wardrobe, and it can be locked with a single key.|Tiệm của ông là một tủ kính không lớn hơn tủ áo, khoá bằng một chìa.
When he started, there were nine watch repairers on the street.|Lúc ông bắt đầu, con phố có chín thợ sửa đồng hồ.
Now he is the only one left.|Giờ chỉ còn mình ông.
Most people check the time on their phones, and cheap watches are thrown away when they stop.|Hầu hết mọi người xem giờ trên điện thoại, đồng hồ rẻ thì hỏng là vứt.
Even so, Mr. Bao is seldom without work.|Dù vậy ông Bảo hiếm khi hết việc.
His customers bring him watches that belonged to their parents, and they do not care what the repair costs.|Khách mang tới đồng hồ của ba mẹ, họ không quan tâm sửa hết bao nhiêu.
"I am not repairing watches," he says. "I am repairing memories."|"Tôi không sửa đồng hồ," ông nói. "Tôi sửa ký ức."
The hardest part of the job is finding old pieces, many of which are no longer made.|Phần khó nhất là tìm linh kiện cũ, nhiều món không còn sản xuất.
He sometimes buys broken watches at markets just to take them apart.|Đôi khi ông mua đồng hồ hỏng ngoài chợ chỉ để tháo ra.
For years he believed that his skills would disappear with him.|Nhiều năm ông tin tay nghề sẽ mất theo mình.
Then a young woman called Ngan, who studies engineering, asked if she could watch him work.|Rồi một cô gái trẻ tên Ngân, học kỹ thuật, xin được xem ông làm.
She now comes every Saturday, and she has already repaired six watches by herself.|Giờ cô tới mỗi thứ bảy và đã tự sửa được sáu chiếc.
Mr. Bao says that she is too fast, which he does not mean as praise.|Ông Bảo nói cô làm nhanh quá, và đó không phải lời khen.`, `
T|3|Several watch repairers still work on the street.|F
T|9|Mr. Bao sometimes buys watches that do not work.|T
T|-|Mr. Bao's father also repaired watches.|NG
D|2|There used to be ___ watch repairers on the street.|nine
D|12|Ngan has repaired ___ watches alone.|six
A|13|What does Mr. Bao think about Ngan's speed?|She should work more slowly|She is better than he is|She should charge more`);
dc4('hang-xom-am-nhac', 'nhacua', 'Hoà giải tiếng ồn', `
For three months, the residents of Block C argued about a trumpet.|Ba tháng liền, cư dân khu C cãi nhau vì một cây kèn.
It belonged to a seventeen-year-old boy called Khang, who practiced every evening.|Nó của cậu bé mười bảy tuổi tên Khang, tối nào cũng tập.
He was preparing for the entrance exam of a music school, and he needed at least two hours a day.|Cậu đang chuẩn bị thi vào trường nhạc và cần ít nhất hai tiếng mỗi ngày.
His neighbors, several of whom worked early shifts, needed to sleep.|Hàng xóm, nhiều người làm ca sớm, thì cần ngủ.
Angry notes were left on the family's door, and somebody even called the police.|Giấy nhắn giận dữ dán lên cửa nhà cậu, có người còn gọi công an.
The situation changed when an elderly neighbor invited everyone for tea.|Tình hình thay đổi khi một bác hàng xóm lớn tuổi mời mọi người uống trà.
She asked each person to explain not what they wanted, but why they wanted it.|Bà yêu cầu mỗi người giải thích không phải muốn gì, mà vì sao muốn vậy.
Once people had listened to each other, a solution was found in less than an hour.|Khi mọi người lắng nghe nhau, giải pháp được tìm ra chưa tới một tiếng.
The laundry room in the basement was empty after six o'clock, and its thick walls kept the sound in.|Phòng giặt dưới tầng hầm trống sau sáu giờ, tường dày giữ được âm thanh.
Khang could practice there as long as he swept the floor afterwards.|Khang được tập ở đó miễn là quét sàn sau khi tập.
He passed his exam in June.|Tháng sáu cậu thi đậu.
To thank his neighbors, he gave a short concert in the yard, which was attended by everybody in the building.|Để cảm ơn, cậu diễn một buổi nhỏ ngoài sân, cả toà nhà tới xem.
The person who had called the police brought flowers.|Người từng gọi công an mang hoa tới.
Since then, the residents have used the same method to solve problems with parking, pets and, most recently, karaoke.|Từ đó cư dân dùng cách này giải quyết chuyện đậu xe, thú cưng và gần đây nhất là karaoke.`, `
T|2|Khang was practicing for an exam.|T
T|11|Only a few neighbors came to the concert.|F
T|-|The elderly neighbor used to be a music teacher.|NG
D|8|The laundry room is in the ___.|basement
D|9|After practicing, Khang had to sweep the ___.|floor
A|6|What did the elderly neighbor ask people to explain?|Their reasons|Their rules|Their complaints to the police`);
dc4('an-cham', 'anuong', 'Bữa trưa im lặng', `
Once a month, a restaurant in the hills serves lunch in complete silence.|Mỗi tháng một lần, một nhà hàng trên đồi phục vụ bữa trưa hoàn toàn im lặng.
Guests hand over their phones at the door and are given a card with three simple hand signs.|Khách gửi điện thoại ở cửa và nhận tấm thẻ có ba ký hiệu tay đơn giản.
One means "more," one means "thank you," and one means "I'm full."|Một nghĩa là "thêm", một là "cảm ơn", một là "tôi no rồi".
The meal lasts for ninety minutes and has seven small dishes.|Bữa ăn kéo dài chín mươi phút, có bảy món nhỏ.
The cook, Mrs. Diep, got the idea after losing her voice for a week.|Đầu bếp, cô Diệp, có ý tưởng này sau khi mất giọng một tuần.
She noticed that food tasted stronger when she was not talking.|Cô nhận ra thức ăn đậm vị hơn khi không nói chuyện.
Her family thought that nobody would pay for such an experience.|Gia đình cô nghĩ không ai trả tiền cho trải nghiệm như vậy.
Today, guests have to book six weeks in advance.|Giờ khách phải đặt trước sáu tuần.
Many of them admit that the first ten minutes are uncomfortable.|Nhiều người thừa nhận mười phút đầu khó chịu.
People look around, smile nervously and eat too quickly.|Người ta nhìn quanh, cười ngượng và ăn quá nhanh.
After that, they begin to slow down, and some even close their eyes.|Sau đó họ chậm lại, có người còn nhắm mắt.
Couples say that they understand each other surprisingly well without words.|Các cặp đôi nói họ hiểu nhau tốt bất ngờ dù không lời.
Children are welcome, although Mrs. Diep admits that babies do not always follow the rules.|Trẻ em được chào đón, dù cô Diệp thừa nhận em bé không phải lúc nào cũng theo luật.
When the meal ends, a bell is rung and everybody starts talking at once.|Khi bữa ăn kết thúc, chuông rung và mọi người cùng nói một lúc.
For the staff, that sudden noise is the best part of the day.|Với nhân viên, tiếng ồn bất chợt đó là lúc vui nhất trong ngày.`, `
T|0|The silent lunch takes place every week.|F
T|7|Guests need to book early.|T
T|-|The silent lunch costs more than a normal lunch.|NG
D|3|The lunch has ___ small dishes.|seven
D|13|A ___ is rung at the end of the meal.|bell
A|4|How did Mrs. Diep get the idea?|She lost her voice|She visited another restaurant|Her family suggested it`);
dc4('ve-tranh-hem', 'vanhoa', 'Con hẻm được vẽ lại', `
Alley 47 used to be a place that people avoided after dark.|Hẻm 47 từng là nơi người ta tránh sau khi trời tối.
The walls were dirty, the lights were broken, and rubbish was left on the corners.|Tường dơ, đèn hỏng, rác bỏ ở các góc.
Then a group of art students offered to paint the walls in exchange for lunch.|Rồi một nhóm sinh viên mỹ thuật đề nghị vẽ tường đổi lấy bữa trưa.
They did not paint famous faces or cartoon characters.|Họ không vẽ gương mặt nổi tiếng hay nhân vật hoạt hình.
Instead, they asked the residents for stories and painted those.|Thay vào đó, họ hỏi chuyện cư dân rồi vẽ những câu chuyện đó.
One wall shows a barber who has cut hair in the alley for thirty years.|Một bức tường vẽ người thợ cắt tóc làm trong hẻm ba mươi năm.
Another shows two sisters who sold the same soup but did not speak to each other for a decade.|Bức khác vẽ hai chị em bán cùng một món canh mà mười năm không nói chuyện.
The painting made them laugh, and they now share a stall.|Bức tranh làm họ bật cười, giờ họ bán chung một sạp.
Once the walls had been finished, residents replaced the lights themselves.|Vẽ xong, cư dân tự thay đèn.
Visitors soon followed, and so did small cafes.|Khách tham quan kéo tới, rồi các quán cà phê nhỏ cũng theo.
Rents have gone up slightly, which worries some of the older residents.|Tiền thuê tăng nhẹ, khiến vài cư dân lớn tuổi lo lắng.
To deal with this, the community has asked owners not to raise prices for people who already live there.|Để giải quyết, cộng đồng đề nghị chủ nhà không tăng giá với người đang ở.
So far, most owners have agreed, and nobody has had to move away.|Tới giờ, phần lớn chủ nhà đã đồng ý và chưa ai phải dọn đi.
The students return every year to repair the paintings, and every year they are given lunch.|Sinh viên quay lại mỗi năm để sửa tranh, và năm nào cũng được đãi bữa trưa.`, `
T|3|The students painted famous people.|F
T|7|The two sisters work together now.|T
T|-|The students won a prize for the paintings.|NG
D|2|The students painted the walls in exchange for ___.|lunch
D|8|The residents replaced the ___ themselves.|lights
A|10|What worries some older residents?|Higher rents|Too much rubbish|Noisy students`);
dc4('hoc-boi', 'suckhoe', 'Lớp bơi của bà ngoại', `
The oldest student in Mr. Phuc's swimming class is seventy-eight.|Học viên lớn tuổi nhất lớp bơi của thầy Phúc bảy mươi tám tuổi.
She had lived beside a river all her life, but she had never learned to swim.|Bà sống cạnh sông cả đời mà chưa từng học bơi.
"When I was a girl, we were told that the water was for boys," she explains.|"Hồi tôi còn nhỏ, người ta nói nước là của con trai," bà giải thích.
Mr. Phuc started the class three years ago after a flood in his district.|Thầy Phúc mở lớp ba năm trước sau trận lụt ở quận.
He realized that many older women were frightened of water even when it was only knee-deep.|Thầy nhận ra nhiều phụ nữ lớn tuổi sợ nước dù nước chỉ tới gối.
The lessons are free and take place before sunrise, when the public pool is empty.|Lớp miễn phí, học trước bình minh khi hồ bơi công cộng vắng.
For the first two weeks, nobody swims at all.|Hai tuần đầu, không ai bơi cả.
Students sit on the edge, put their feet in the water and practice breathing.|Học viên ngồi trên bờ, thả chân xuống nước và tập thở.
Mr. Phuc believes that fear must be removed before any skill can be taught.|Thầy Phúc tin phải hết sợ rồi mới dạy được kỹ năng.
So far, sixty-four women have completed the course.|Tới nay sáu mươi bốn phụ nữ đã học xong khoá.
Many of them say that they sleep better and that their knees hurt less.|Nhiều người nói họ ngủ ngon hơn và đầu gối bớt đau.
Some of the students have started to bring their granddaughters.|Vài học viên bắt đầu dẫn cháu gái theo.
The class has become so popular that two former students now work as assistants.|Lớp đông tới mức hai cựu học viên giờ làm trợ giảng.
One of them is the woman of seventy-eight, who has never missed a lesson.|Một trong hai người chính là bà bảy mươi tám tuổi, chưa nghỉ buổi nào.`, `
T|1|The oldest student learned to swim as a child.|F
T|5|Students do not have to pay for the lessons.|T
T|-|Mr. Phuc has won swimming competitions.|NG
D|3|The class was started after a ___.|flood
D|9|___ women have finished the course.|sixty-four
A|7|What happens in the first two weeks?|Students practice breathing|Students swim across the pool|Students teach their granddaughters`);
dc4('thu-tay', 'connguoi', 'Hộp thư gửi người lạ', `
Outside a post office in the south of the city, there is a yellow box that belongs to nobody.|Trước một bưu điện phía nam thành phố có hộp thư màu vàng không của ai.
Letters put into it have no name and no address.|Thư bỏ vào không có tên cũng không địa chỉ.
They are written to strangers, and they are delivered to people who live alone.|Chúng được viết cho người lạ và gửi tới người sống một mình.
The project is run by volunteers, who read every letter first to make sure that it is kind.|Dự án do tình nguyện viên điều hành, họ đọc trước từng lá thư để chắc rằng nó tử tế.
About one letter in fifty is rejected.|Khoảng năm mươi lá thì một lá bị loại.
Most writers are students, but one of the most regular is a truck driver who writes during his breaks.|Phần lớn người viết là học sinh, nhưng một người viết đều nhất là tài xế xe tải, viết lúc nghỉ.
He describes the places he passes through, because he thinks that the readers may not be able to travel.|Anh tả những nơi mình đi qua, vì nghĩ người đọc có thể không đi xa được.
The letters must be written by hand.|Thư phải viết tay.
According to the volunteers, a printed page looks like an advertisement and is often thrown away unopened.|Theo các tình nguyện viên, tờ in trông như quảng cáo và thường bị vứt mà chưa mở.
People who receive a letter are not expected to answer.|Người nhận thư không cần trả lời.
Nevertheless, more than half of them do, and their replies are displayed on a wall inside the post office.|Dù vậy hơn một nửa vẫn trả lời, và thư hồi âm được treo trên tường trong bưu điện.
One reply has only five words: "I read it every morning."|Một hồi âm chỉ có năm chữ: "Sáng nào tôi cũng đọc."
The volunteers do not know how long the project will continue, since it depends on donations of paper and stamps.|Tình nguyện viên không biết dự án kéo dài bao lâu, vì nó phụ thuộc giấy và tem quyên góp.
What they do know is that the yellow box has never been empty.|Điều họ biết là hộp thư vàng chưa bao giờ trống.`, `
T|9|People must answer the letters they receive.|F
T|3|Volunteers read the letters before they are delivered.|T
T|-|The truck driver has met one of his readers.|NG
D|8|A printed page looks like an ___.|advertisement
D|10|Replies are displayed on a ___ in the post office.|wall
A|6|What does the truck driver write about?|Places he sees|His family|The post office`);
dc4('lam-o-nha', 'congviec', 'Một tuần bốn ngày làm', `
Last year, a software company with sixty employees decided to close its office on Fridays.|Năm ngoái, một công ty phần mềm sáu mươi nhân viên quyết định đóng cửa thứ sáu.
Salaries were not reduced, and nobody was asked to work longer from Monday to Thursday.|Lương không giảm và không ai phải làm thêm từ thứ hai tới thứ năm.
The director, Ms. Vy, had calculated that almost a third of the week was being spent in meetings.|Giám đốc, chị Vy, tính ra gần một phần ba tuần bị dùng cho họp hành.
She introduced two new rules.|Chị đưa ra hai quy tắc mới.
No meeting could last longer than twenty minutes, and every meeting needed a written goal.|Không cuộc họp nào quá hai mươi phút, và cuộc nào cũng phải có mục tiêu viết ra.
If nobody could write the goal, the meeting was cancelled.|Nếu không ai viết ra được mục tiêu, cuộc họp bị huỷ.
After six months, the company was finishing as many projects as before.|Sau sáu tháng, công ty hoàn thành số dự án như trước.
Employees took fewer sick days, and only one person left, compared with eight the previous year.|Nhân viên nghỉ bệnh ít hơn, chỉ một người nghỉ việc, so với tám người năm trước đó.
There were difficulties, however.|Tuy nhiên cũng có khó khăn.
Some clients were annoyed when nobody answered the phone on Fridays.|Vài khách hàng bực khi thứ sáu không ai nghe máy.
The company now has a small team that works on Friday and rests on Monday instead.|Giờ công ty có nhóm nhỏ làm thứ sáu và nghỉ bù thứ hai.
Ms. Vy does not claim that the system would suit every business.|Chị Vy không cho rằng cách này hợp với mọi doanh nghiệp.
"A hospital cannot simply close," she says, "but it can still ask which meetings it really needs."|"Bệnh viện không thể cứ đóng cửa," chị nói, "nhưng vẫn có thể tự hỏi cuộc họp nào thật sự cần."
Asked what she does with her own Fridays, she smiles and says that she is learning to do nothing.|Được hỏi thứ sáu làm gì, chị cười và nói đang tập không làm gì cả.`, `
T|1|Employees earn less than they did before.|F
T|7|Fewer people left the company than in the previous year.|T
T|-|Other software companies have started to close on Fridays.|NG
D|4|Meetings cannot be longer than ___ minutes.|twenty
D|10|A small team works on Friday and rests on ___.|Monday
A|9|Why were some clients unhappy?|Nobody answered on Fridays|Projects were late|Prices went up`);
