// maps.js: khai báo các cung đường. Muốn thêm phố mới thì thêm một mục vào MAPS.
'use strict';
// Mọi loại địa điểm có trong game. w: bề ngang mặt tiền, full: chiếm trọn ô phố, sz: số ô (ngang, dọc)
const LMD = {
  temple: { full: 1, en: 'temple', ipa: '/ˈtem.pəl/', vi: 'chùa' },
  bakery: { w: 15, en: 'bakery', ipa: '/ˈbeɪ.kər.i/', vi: 'tiệm bánh' },
  school: { full: 1, en: 'school', ipa: '/skuːl/', vi: 'trường học' },
  bank: { w: 17, en: 'bank', ipa: '/bæŋk/', vi: 'ngân hàng' },
  gas: { w: 20, en: 'gas station', ipa: '/ˈɡæs ˌsteɪ.ʃən/', vi: 'cây xăng' },
  pharmacy: { w: 14, en: 'pharmacy', ipa: '/ˈfɑːr.mə.si/', vi: 'nhà thuốc' },
  cafe: { w: 14, en: 'coffee shop', ipa: '/ˈkɑː.fi ˌʃɑːp/', vi: 'quán cà phê' },
  market: { full: 1, en: 'market', ipa: '/ˈmɑːr.kɪt/', vi: 'chợ' },
  cinema: { w: 18, en: 'cinema', ipa: '/ˈsɪn.ə.mə/', vi: 'rạp phim' },
  hotel: { w: 17, en: 'hotel', ipa: '/hoʊˈtel/', vi: 'khách sạn' },
  park: { full: 1, sz: [2, 1], en: 'park', ipa: '/pɑːrk/', vi: 'công viên' },
  post: { w: 18, en: 'post office', ipa: '/ˈpoʊst ˌɑː.fɪs/', vi: 'bưu điện' },
  super: { w: 19, en: 'supermarket', ipa: '/ˈsuː.pərˌmɑːr.kɪt/', vi: 'siêu thị' },
  hospital: { full: 1, en: 'hospital', ipa: '/ˈhɑː.spɪ.t̬əl/', vi: 'bệnh viện' },
  resto: { w: 15, en: 'restaurant', ipa: '/ˈres.tə.rɑːnt/', vi: 'nhà hàng' },
  flower: { w: 13, en: 'flower shop', ipa: '/ˈflaʊ.ɚ ˌʃɑːp/', vi: 'tiệm hoa' },
  book: { w: 14, en: 'bookshop', ipa: '/ˈbʊk.ʃɑːp/', vi: 'nhà sách' },
  church: { full: 1, en: 'church', ipa: '/tʃɝːtʃ/', vi: 'nhà thờ' },
  theater: { full: 1, en: 'theater', ipa: '/ˈθiː.ə.t̬ɚ/', vi: 'nhà hát' },
  museum: { full: 1, en: 'museum', ipa: '/mjuːˈziː.əm/', vi: 'bảo tàng' },
  lake: { full: 1, sz: [2, 2], en: 'lake', ipa: '/leɪk/', vi: 'hồ' },
  tower: { w: 18, en: 'office building', ipa: '/ˈɑː.fɪs ˌbɪl.dɪŋ/', vi: 'toà nhà văn phòng' },
  bus: { w: 20, en: 'bus station', ipa: '/ˈbʌs ˌsteɪ.ʃən/', vi: 'bến xe buýt' },
  station: { w: 20, en: 'train station', ipa: '/ˈtreɪn ˌsteɪ.ʃən/', vi: 'ga tàu' },
  noodle: { w: 13, en: 'noodle shop', ipa: '/ˈnuː.dəl ˌʃɑːp/', vi: 'quán phở' },
  police: { w: 16, en: 'police station', ipa: '/pəˈliːs ˌsteɪ.ʃən/', vi: 'đồn công an' },
  library: { w: 17, en: 'library', ipa: '/ˈlaɪ.brer.i/', vi: 'thư viện' },
  garden: { full: 1, en: 'flower garden', ipa: '/ˈflaʊ.ɚ ˌɡɑːr.dən/', vi: 'vườn hoa' },
  tailor: { w: 14, en: 'tailor shop', ipa: '/ˈteɪ.lɚ ˌʃɑːp/', vi: 'tiệm may' },
  lantern: { w: 14, en: 'lantern shop', ipa: '/ˈlæn.tɚn ˌʃɑːp/', vi: 'tiệm lồng đèn' },
  citadel: { full: 1, sz: [2, 2], en: 'citadel', ipa: '/ˈsɪt̬.ə.del/', vi: 'Đại Nội' },
  flag: { full: 1, en: 'flag tower', ipa: '/ˈflæɡ ˌtaʊ.ɚ/', vi: 'cột cờ' },
  pagoda: { full: 1, en: 'pagoda', ipa: '/pəˈɡoʊ.də/', vi: 'tháp chùa' },
  hat: { w: 14, en: 'hat shop', ipa: '/ˈhæt ˌʃɑːp/', vi: 'tiệm nón' },
  floating: { full: 1, sz: [2, 1], en: 'floating market', ipa: '/ˈfloʊ.t̬ɪŋ ˌmɑːr.kɪt/', vi: 'chợ nổi' },
  pier: { full: 1, en: 'pier', ipa: '/pɪr/', vi: 'bến tàu' },
  fruit: { full: 1, en: 'fruit garden', ipa: '/ˈfruːt ˌɡɑːr.dən/', vi: 'vườn trái cây' },
  mill: { full: 1, en: 'rice mill', ipa: '/ˈraɪs ˌmɪl/', vi: 'nhà máy xay lúa' }
};

const TENHN = ['TẠP HOÁ BÀ LAN', 'SỬA XE ANH TÚ', 'CẮT TÓC NAM', 'ÁO DÀI THU HÀ', 'ĐIỆN NƯỚC HÙNG', 'KÍNH MẮT SÁNG', 'IN PHUN SỐ 7', 'VẢI LỤA TƠ TẰM', 'SƠN BẢ MINH', 'SỬA KHOÁ PHỐ', 'GIẶT LÀ SẠCH', 'ĐỒNG HỒ CỔ', 'CHĂN GA ẤM', 'GỐM SỨ PHỐ CỔ', 'ĐỒ CHƠI TRĂNG', 'ĐÀN NHỊ ĐÀN BẦU', 'MAY COM LÊ', 'XE ĐẠP CŨ'];
const TENCL = ['TẠP HOÁ CHÚ XỒI', 'SỬA XE A LỦNG', 'HỚT TÓC PHÁT', 'MAY SƯỜN XÁM', 'ĐIỆN MÁY VĨNH', 'MẮT KÍNH TÂN', 'IN THIỆP HỒNG', 'VẢI SỈ KIM BIÊN', 'SƠN TƯỜNG HƯNG', 'KHOÁ CỬA AN', 'GIẶT ỦI A MÚI', 'ĐỒNG HỒ PHÚC', 'MỀN GỐI LỘC', 'LỒNG ĐÈN GỐM', 'ĐỒ CHƠI SỈ LẺ', 'NHẠC CỤ HOÀ', 'ĐỒ CƯỚI SONG', 'XE ĐẠP HÀO'];

const TENDL = ['TẠP HOÁ CÔ THÔNG', 'SỬA XE DỐC CAO', 'CẮT TÓC SƯƠNG MAI', 'ÁO LEN CÔ BA', 'ĐIỆN NƯỚC ĐỒI', 'MẮT KÍNH SƯƠNG', 'IN ẢNH KỶ NIỆM', 'LEN SỢI ẤM', 'SƠN NHÀ PHỐ NÚI', 'SỬA KHOÁ DỐC', 'GIẶT SẤY KHÔ', 'ĐỒNG HỒ XƯA', 'CHĂN LEN DÀY', 'GỐM ĐẤT ĐỒI', 'THÚ BÔNG DÂU TÂY', 'ĐÀN GỖ THÔNG', 'THUÊ ÁO KHOÁC', 'XE ĐẠP ĐÔI'];
const TENHA = ['TẠP HOÁ BÀ BỐN', 'SỬA XE CHÚ NĂM', 'HỚT TÓC PHỐ HỘI', 'ÁO DÀI LỤA HOÀI', 'ĐÈN ĐIỆN CẨM', 'MẮT KÍNH HOÀI', 'IN TRANH KHẮC GỖ', 'VẢI LỤA MÃ CHÂU', 'SƠN MÀI PHỐ CỔ', 'SỬA KHOÁ CẦU', 'GIẶT ỦI BẾN SÔNG', 'ĐỒNG HỒ PHỐ HỘI', 'GỐI THÊU TAY', 'GỐM THANH HÀ', 'TÒ HE ĐẤT NUNG', 'ĐÀN TRANH HOÀI', 'THUÊ ÁO DÀI', 'XE ĐẠP THUÊ'];
const TENHUE = ['TẠP HOÁ O GÁI', 'SỬA XE MỆ TƯ', 'HỚT TÓC VĨ DẠ', 'ÁO DÀI TÍM HUẾ', 'ĐIỆN NƯỚC KIM LONG', 'MẮT KÍNH HƯƠNG', 'IN TRANH LÀNG SÌNH', 'VẢI LỤA GIA HỘI', 'SƠN MÀI CỐ ĐÔ', 'SỬA KHOÁ AN CỰU', 'GIẶT ỦI BẾN NGỰ', 'ĐỒNG HỒ XƯA', 'CHĂN GỐI THÊU', 'GỐM PHƯỚC TÍCH', 'DIỀU GIẤY CỐ ĐÔ', 'ĐÀN CA HUẾ', 'THUÊ CỔ PHỤC', 'XE ĐẠP BẾN SÔNG'];
const TENCT = ['TẠP HOÁ CÔ ÚT', 'SỬA XE ANH HAI', 'HỚT TÓC NINH KIỀU', 'ÁO BÀ BA CÔ TƯ', 'ĐIỆN NƯỚC CÁI KHẾ', 'MẮT KÍNH TÂY ĐÔ', 'IN BẢNG HIỆU', 'KHĂN RẰN BẾN SÔNG', 'SƠN GHE CHÚ CHÍN', 'SỬA KHOÁ CÁI RĂNG', 'GIẶT ỦI SÔNG HẬU', 'ĐỒNG HỒ TÂY ĐÔ', 'CHIẾU CÓI LONG ĐỊNH', 'LU GỐM MIỆT VƯỜN', 'DIỀU GIẤY ĐỒNG XANH', 'ĐỜN CA TÀI TỬ', 'MÁY NỔ VỎ LÃI', 'XE ĐẠP MIỆT VƯỜN'];

// lm: địa điểm [ô ngang, ô dọc, mặt, lệch]; cut: đoạn đường cấm xe, biến thành phố đi bộ; mid: dải giữa phố
const MAPS = {
  kenh: {
    city: 'hcm', vi: 'Bờ kênh', kv: 'Sài Gòn nhà ống', mo: 'Kênh xanh chạy giữa phố, ba cây cầu vòm, nhà ống đủ màu.', style: 'sg', seed: 77, far: 1, sign: 'PHỐ MÂY',
    mid: { t: 'canal', cross: [1, 3, 4] }, cut: [], trees: ['phuong', 'me', 'bang', 'hoa'], lights: [[1, 1], [3, 1], [2, 2], [4, 3], [1, 4], [3, 4], [4, 1]],
    lm: { temple: [0, 0], bakery: [1, 0, 'S', 14], school: [2, 0], bank: [3, 0, 'S', -14], gas: [4, 0, 'S', -13], pharmacy: [0, 1, 'N', 14], cafe: [1, 1, 'S', -14], market: [2, 1], cinema: [3, 1, 'N', 13], hotel: [4, 1, 'S', 13], park: [0, 3], post: [2, 3, 'N', 13], super: [3, 3, 'S', -13], hospital: [4, 3], resto: [0, 4, 'N', 14], flower: [1, 4, 'N', 14], book: [3, 4, 'N', 14] }
  },
  quan1: {
    city: 'hcm', vi: 'Trung tâm Quận 1', kv: 'Cao ốc và bờ sông', mo: 'Cao ốc kính, nhà thờ gạch đỏ, phố đi bộ đổ ra bến sông.', style: 'q1', seed: 211, far: 1.7, sign: 'BẾN SÔNG', river: 1,
    cut: [[2, 3, 2, 4], [2, 4, 2, 5], [3, 1, 3, 2]], trees: ['dau', 'me', 'dau', 'hoa'], lights: [[1, 1], [2, 1], [4, 1], [1, 2], [3, 2], [4, 3], [1, 4], [3, 4], [3, 3]],
    lm: { park: [0, 0], church: [2, 0], bakery: [3, 0, 'S', -14], museum: [4, 0], cafe: [1, 1, 'S', -14], post: [2, 1, 'N', 13], bank: [3, 1, 'S', 13], pharmacy: [4, 1, 'N', 14], market: [0, 2], tower: [1, 2, 'S', -13], theater: [3, 2], cinema: [4, 2, 'N', 13], super: [1, 3, 'S', -13], book: [2, 3, 'N', 14], hotel: [4, 3, 'S', -13], bus: [0, 4, 'N', -13], resto: [2, 4, 'N', -14], flower: [3, 4, 'N', 14] }
  },
  cholon: {
    city: 'hcm', vi: 'Chợ Lớn', kv: 'Phố người Hoa', mo: 'Lồng đèn đỏ giăng ngang đường, biển đứng san sát, chợ sỉ chen chúc.', style: 'cl', seed: 58, far: .8, sign: 'CHỢ LỚN', ten: TENCL,
    cut: [[3, 2, 3, 3], [1, 3, 1, 4], [4, 1, 4, 2]], trees: ['me', 'bang', 'me', 'phuong'], strings: ['0,1,1,1', '1,1,2,1', '2,2,3,2', '1,2,2,2', '2,3,3,3', '3,3,4,3', '2,1,2,2', '3,1,3,2', '2,4,3,4', '1,4,2,4'], lights: [[2, 1], [3, 1], [1, 2], [2, 3], [4, 3], [2, 4], [4, 4]],
    lm: { police: [0, 0, 'S', -13], hospital: [4, 0], temple: [1, 1], pharmacy: [2, 0, 'S', -14], resto: [0, 1, 'S', 14], bank: [3, 1, 'N', 13], flower: [4, 1, 'S', 14], market: [2, 2], school: [0, 3], noodle: [3, 2, 'S', 14], gas: [4, 2, 'S', -13], cinema: [1, 3, 'N', -13], hotel: [2, 3, 'S', 13], cafe: [3, 3, 'S', -14], super: [1, 4, 'N', 13], bus: [4, 4, 'N', 13], bakery: [3, 0, 'S', -14] }
  },
  phoco: {
    city: 'hn', vi: 'Phố cổ', kv: 'Ba mươi sáu phố phường', mo: 'Nhà mái ngói hẹp ngang, cổng ô cũ, hàng quán tràn ra vỉa hè.', style: 'hn', seed: 36, far: .5, sign: 'PHỐ CỔ', ten: TENHN, gate: [[0, 1, 0, 2], [3, 0, 3, 1]],
    cut: [[2, 1, 2, 2], [2, 3, 3, 3], [1, 4, 1, 5]], trees: ['sau', 'bang', 'hoa', 'sau'], strings: ['1,2,2,2', '2,2,3,2', '1,1,2,1', '3,2,4,2', '1,3,2,3', '2,4,3,4'], lights: [[1, 1], [3, 1], [2, 2], [4, 2], [1, 3], [3, 4], [4, 3]],
    lm: { bakery: [0, 0, 'S', -14], market: [1, 0], noodle: [2, 0, 'S', 14], bank: [4, 0, 'S', 13], cafe: [0, 1, 'S', 14], book: [1, 1, 'S', -14], pharmacy: [2, 1, 'S', -14], temple: [3, 1], police: [4, 2, 'N', -13], hotel: [1, 2, 'S', 13], flower: [3, 2, 'S', -14], church: [0, 3], cinema: [1, 3, 'S', 13], resto: [2, 3, 'S', -14], school: [4, 3], library: [3, 4, 'N', 13] }
  },
  hoguom: {
    city: 'hn', vi: 'Quanh Hồ Gươm', kv: 'Phố Pháp ven hồ', mo: 'Tháp giữa hồ, cầu gỗ đỏ, liễu rủ và biệt thự vàng cửa xanh.', style: 'phap', seed: 1010, far: .7, sign: 'BỜ HỒ', ten: TENHN,
    cut: [[2, 4, 2, 5], [4, 1, 4, 2]], trees: ['lieu', 'sau', 'hoa', 'sau'], strings: ['1,1,2,1', '2,1,3,1'], lights: [[1, 1], [3, 1], [3, 3], [1, 3], [4, 3], [3, 4], [1, 4]],
    lm: { church: [0, 0], book: [1, 0, 'S', -14], cafe: [2, 0, 'S', 14], cinema: [3, 0, 'S', 13], lake: [1, 1], noodle: [0, 1, 'S', 14], post: [3, 1, 'S', -13], bank: [4, 1, 'N', 13], super: [4, 2, 'N', 13], pharmacy: [0, 2, 'S', -14], hotel: [3, 2, 'S', 13], flower: [1, 3, 'N', 14], bakery: [2, 3, 'N', -14], theater: [4, 3], resto: [0, 3, 'S', 14], police: [2, 3, 'S', -13], library: [1, 4, 'N', 13], museum: [3, 4] }
  },
  tapthe: {
    city: 'hn', vi: 'Tập thể, đường tàu', kv: 'Hà Nội bao cấp', mo: 'Ban công chuồng cọp, xóm đường tàu, gác chắn hạ là phải chờ.', style: 'tt', seed: 1986, far: .8, sign: 'KIM LIÊN', ten: TENHN,
    mid: { t: 'rail', cross: [0, 1, 3, 5] }, cut: [[4, 0, 4, 1], [4, 4, 4, 5]], trees: ['sau', 'bang', 'hoa', 'sau'], lights: [[1, 1], [3, 1], [3, 2], [1, 3], [4, 3], [3, 4], [1, 4]],
    lm: { bakery: [0, 0, 'S', 14], school: [1, 0], noodle: [2, 0, 'S', -14], market: [3, 0], cafe: [4, 0, 'S', 14], bank: [0, 1, 'S', -13], pharmacy: [1, 1, 'S', 14], station: [2, 1, 'S', -13], police: [3, 1, 'S', 13], gas: [4, 1, 'S', -13], super: [0, 3, 'S', 13], park: [1, 3], library: [3, 3, 'S', 13], hospital: [4, 3], resto: [0, 4, 'S', -14], flower: [1, 4, 'N', -14], bus: [3, 4, 'N', -13] }
  },
  // cao: độ cao (mét) từng ngã; ô có địa điểm chiếm trọn thì bốn góc phải bằng nhau
  dalat: {
    city: 'dl', bang: 1, vi: 'Phố núi Đà Lạt', kv: 'Dốc cao, sương và thông', mo: 'Phố lên đồi xuống dốc, biệt thự mái nhọn, thông reo quanh hồ, mai anh đào hồng cả đường.', style: 'dl', seed: 1893, far: .5, sign: 'ĐÀ LẠT', ten: TENDL, nui: 1,
    cao: [[10, 10, 8, 7, 8, 8], [10, 10, 4, 4, 8, 8], [6, 5.5, 4, 4, 6, 5], [0, 0, 0, 0, 2, 2], [0, 0, 0, 0, 2, 2], [1, 0, 0, 0, 1, 3]],
    cut: [[3, 1, 3, 2]], trees: ['thong', 'dao', 'thong', 'dao'], strings: ['2,2,3,2'], lights: [[1, 1], [4, 1], [3, 2], [1, 2], [4, 3], [3, 3]],
    lm: { church: [0, 0], bakery: [1, 0, 'S', -14], hotel: [2, 0, 'S', 13], cafe: [3, 0, 'S', -14], school: [4, 0], pharmacy: [0, 1, 'S', -14], post: [1, 1, 'S', 13], market: [2, 1], flower: [3, 1, 'S', 14], gas: [4, 1, 'S', -13], bus: [0, 2, 'N', 13], cinema: [2, 2, 'N', -13], station: [3, 2, 'S', 13], super: [1, 2, 'S', 13], book: [4, 2, 'S', 14], theater: [0, 3], lake: [1, 3], bank: [3, 3, 'S', -13], garden: [4, 3], library: [3, 4, 'N', 13], police: [0, 4, 'N', -13], noodle: [4, 4, 'N', -14] }
  },
  hoian: {
    city: 'ha', bang: 2, n: 8, vi: 'Hội An đêm hội', kv: 'Rộng gấp đôi, đèn lồng, sông', mo: 'Phố cổ tường vàng rộng gần gấp đôi các cung khác, đèn lồng khắp nơi, chùa Cầu bắc ngang sông Hoài.', style: 'ha', seed: 1593, far: .28, sign: 'HỘI AN', ten: TENHA, nen: '#8fae68', b2: 1,
    mid: { t: 'hoai', w: 15, cross: [1, 3, 6], cau: 4 }, cut: [[3, 0, 3, 1], [4, 1, 4, 2], [5, 5, 5, 6], [2, 4, 2, 5]], trees: ['giay', 'cau', 'bang', 'giay'], strings: ['0,2,1,2', '2,2,3,2', '3,2,4,2', '4,2,5,2', '1,3,2,3', '2,3,3,3', '3,3,4,3', '4,3,5,3', '5,3,6,3', '3,1,4,1', '2,1,3,1', '3,4,4,4', '1,4,2,4', '3,1,3,2', '3,2,3,3', '1,2,1,3', '4,4,5,4'],
    lights: [[1, 1], [3, 1], [5, 1], [2, 2], [6, 2], [1, 3], [3, 3], [6, 4], [3, 4], [1, 5], [4, 5], [5, 6], [3, 6]],
    lm: { school: [0, 0], bakery: [1, 0, 'S', 14], museum: [2, 0], bus: [4, 0, 'S', -13], post: [5, 0, 'S', 13], hospital: [6, 0], tailor: [0, 1, 'S', 14], temple: [1, 1], lantern: [2, 1, 'S', -14], market: [3, 1], cafe: [4, 1, 'S', 14], bank: [5, 1, 'S', -13], book: [6, 1, 'S', 14], noodle: [0, 2, 'S', -14], resto: [2, 2, 'S', 14], flower: [4, 2, 'S', -14], hotel: [5, 2, 'S', 13], pharmacy: [1, 4, 'S', -14], cinema: [3, 4, 'S', 13], garden: [5, 4], library: [2, 5, 'N', 13], park: [0, 5], super: [3, 5, 'S', -13], police: [4, 5, 'S', 13], theater: [6, 5], church: [5, 6], gas: [2, 6, 'N', -13] }
  },
  // cau2: khách chỉ đường theo cây cầu và tả nơi đến "đối diện" chỗ nào; tt: ngã có cầu Trường Tiền
  hue: {
    city: 'hue', bang: 3, n: 8, vi: 'Cố đô Huế', kv: 'Đại Nội, sông Hương, cầu', mo: 'Đại Nội mái vàng bên bờ bắc, phố bên bờ nam. Khách hay chỉ đường qua cầu, nghe kỹ kẻo qua nhầm sông.', style: 'hue', seed: 1802, far: .25, sign: 'ĐÔNG BA', ten: TENHUE, nen: '#8fae68', b2: 1, cau2: 1,
    mid: { t: 'huong', w: 17, cross: [1, 4, 6], tt: 4 }, cut: [[1, 0, 1, 1], [3, 5, 3, 6], [5, 4, 5, 5]], trees: ['phuong', 'cau', 'phuong', 'hoa'], strings: ['4,2,5,2', '3,5,4,5'],
    lights: [[1, 2], [4, 2], [6, 2], [5, 1], [1, 3], [4, 3], [6, 3], [1, 4], [4, 4], [2, 5], [4, 5], [6, 5], [3, 6]],
    lm: { bakery: [0, 0, 'S', 14], cafe: [1, 0, 'S', -14], citadel: [2, 0], bank: [4, 0, 'S', 13], museum: [5, 0], police: [6, 0, 'S', -13], pharmacy: [0, 1, 'N', -14], book: [1, 1, 'S', 14], flower: [4, 1, 'N', 14], post: [6, 1, 'S', 13], pagoda: [0, 2], hat: [1, 2, 'S', -14], flag: [2, 2], resto: [4, 2, 'S', 14], market: [5, 2], noodle: [6, 2, 'S', -14], tailor: [0, 4, 'S', -14], hotel: [1, 4, 'S', 13], school: [2, 4], cinema: [3, 4, 'S', -13], bus: [4, 4, 'S', 13], hospital: [5, 4], theater: [6, 4], super: [1, 5, 'N', 13], library: [2, 5, 'N', 13], gas: [3, 5, 'S', -13], church: [4, 5], station: [0, 6, 'N', 13], park: [5, 6] }
  },
  // sông rộng, cầu xa nhau: khách dặn đường dài, đi nhầm bờ là phải vòng
  cantho: {
    city: 'ct', bang: 4, n: 8, vi: 'Cần Thơ sông nước', kv: 'Chợ nổi, bến Ninh Kiều, vườn', mo: 'Ghe treo trái cây trên sào, bến tàu đông khách, vườn trái cây ven sông. Sông rộng, cầu xa nhau, khách dặn đường dài.', style: 'ct', seed: 1876, far: .3, sign: 'NINH KIỀU', ten: TENCT, nen: '#86b45c', b2: 1, cau2: 1,
    mid: { t: 'hau', w: 18, cross: [2, 5, 7] }, cut: [[3, 0, 3, 1], [1, 4, 1, 5], [6, 6, 7, 6]], trees: ['cau', 'phuong', 'bang', 'hoa'], strings: ['2,2,3,2', '4,5,5,5'],
    lights: [[2, 2], [5, 2], [7, 2], [2, 3], [5, 3], [2, 4], [5, 4], [7, 4], [1, 1], [4, 1], [3, 5], [6, 5], [4, 6]],
    lm: { school: [0, 0], bakery: [1, 0, 'S', 14], hospital: [2, 0], bank: [3, 0, 'S', -13], library: [4, 0, 'S', 13], fruit: [5, 0], gas: [6, 0, 'S', -13], cafe: [0, 1, 'S', 14], temple: [1, 1], cinema: [2, 1, 'S', 13], book: [3, 1, 'S', -14], pharmacy: [4, 1, 'N', 14], super: [5, 1, 'S', 13], church: [6, 1], pier: [0, 2], resto: [1, 2, 'N', 14], hotel: [2, 2, 'N', -13], market: [3, 2], flower: [4, 2, 'N', 14], floating: [5, 2], mill: [0, 4], noodle: [1, 4, 'S', 14], post: [2, 4, 'S', 13], museum: [3, 4], tailor: [4, 4, 'S', -14], bus: [5, 4, 'S', 13], theater: [6, 4], police: [0, 5, 'N', 13], park: [2, 5], station: [5, 6, 'N', -13] }
  }
};
const CITY = { hcm: 'TP.HCM', hn: 'Hà Nội', dl: 'Đà Lạt', ha: 'Hội An', hue: 'Huế', ct: 'Cần Thơ' };

// Kiểu nhà từng nơi. w: bề ngang nhà, fl: số tầng, big: nhà lớn xen kẽ
const KIEU = {
  sg: { wall: ['#f7d26a', '#eea45c', '#7fc6b4', '#f5e4bd', '#ea8472', '#8fc1dc', '#cdda84', '#f4b39c', '#fff3d4', '#5fb0a2', '#f0c0c8', '#d9d2c0'], trim: ['#2f7f6d', '#a33a2a', '#2f5d8a', '#6b3f2a', '#e8e0cc', '#1f5b5b'], w: [4.2, 2.4], fl: [2, 3.4], ngoi: .25 },
  q1: { wall: ['#f5efe0', '#e9d9bd', '#cfe0e6', '#f3c98a', '#d8d4ce', '#f0b79a', '#bcd6d0'], trim: ['#2b3a4a', '#6b3f2a', '#2f5d8a', '#e8e0cc'], w: [4.8, 2.6], fl: [3, 3.8], ngoi: .08, big: { p: .34, w: [12, 5], n: 'cao' } },
  cl: { wall: ['#f3b13e', '#e2705a', '#f4d68a', '#e98f4a', '#c9d6a0', '#f7e2b0', '#d9604a', '#8fbcae'], trim: ['#a8231b', '#1f6b52', '#8a2a1a', '#c98a1e'], w: [3.7, 1.8], fl: [2, 3], ngoi: .35, cl: 1 },
  hn: { wall: ['#e9b93e', '#f1cf72', '#d99a3a', '#e8dcc0', '#c9c29a', '#dba86a', '#b9c7b4', '#efe3c4', '#cf8a5a'], trim: ['#2f6b52', '#3f7f63', '#5a3a24', '#2f5b5b', '#7a4a2c'], w: [3.3, 1.4], fl: [2, 3.2], ngoi: .72, hn: 1 },
  phap: { wall: ['#f2c14e', '#f0cd74', '#e9b04a', '#f6e2b2', '#efe6d0', '#dfc48a'], trim: ['#2f6b52', '#2a5f4c', '#3f7f63'], w: [4.2, 2], fl: [3, 2], ngoi: .55, hn: 1, big: { p: .5, w: [9, 4], n: 'villa' } },
  tt: { wall: ['#e3b64a', '#d8c79a', '#c9b27a', '#e6d3a4', '#b9c2ae', '#d99c5a', '#cfa88a'], trim: ['#2f6b52', '#3a6a7a', '#6b4a34', '#7a8a8e'], w: [3.6, 1.8], fl: [2, 3], ngoi: .35, hn: 1, big: { p: .62, w: [18, 6], n: 'tapthe' } },
  dl: { wall: ['#f3e3c2', '#e9c79a', '#f0d9d0', '#c9d8d0', '#e8b89a', '#f6efe0', '#d9c4a8'], trim: ['#7a3f2a', '#3f6b58', '#5a4a6b', '#8a4a3a'], w: [4.6, 2.2], fl: [2, 2], ngoi: 1, moi: 'dl', big: { p: .5, w: [9, 4], n: 'nhaDoi' } },
  ha: { wall: ['#f0b52e', '#f5c750', '#e8a62a', '#f7d67a', '#eab84f', '#f2be3e'], trim: ['#5a3420', '#2f6b62', '#6b4a2c', '#3f7f9a'], w: [4, 2], fl: [1, 2.3], ngoi: 1, moi: 'ha' },
  hue: { wall: ['#f1dfae', '#e6c988', '#d9c3e2', '#f4ead2', '#cfd6b4', '#e9b98f', '#c7b0d6'], trim: ['#5f3a78', '#6b3a24', '#3f6b52', '#8a2f26'], w: [4.4, 2.2], fl: [1, 2.1], ngoi: 1, moi: 'hue', big: { p: .38, w: [10, 3], n: 'nhaRuong' } },
  ct: { wall: ['#bfe0d8', '#f4e3b8', '#f2b98f', '#9fcbdc', '#f7efd9', '#d7e2a8', '#f0c6c0'], trim: ['#1f6f78', '#8a4a2a', '#2f6b52', '#a8431f'], w: [4.4, 2.2], fl: [1, 2.4], ngoi: .6, moi: 'ct', big: { p: .32, w: [9, 3], n: 'nhaSan' } }
};

const GIO = { sang: 'Sáng sớm', trua: 'Giữa trưa', chieu: 'Chiều vàng', toi: 'Buổi tối' };
const TROI = { nang: 'Tạnh ráo', sau: 'Sau mưa', mua: 'Đang mưa', suong: 'Sương mù' };
// a: số xe, w: người đi bộ, lo..hi: khoảng làn xe máy lấn, r: bán kính dồn xe quanh người chơi
const MATDO = {
  vang: { vi: 'Vắng', mo: 'đường thoáng, dễ nghe', a: 34, w: 50, lo: 2.7, hi: 3.9, r: 135 },
  vua: { vi: 'Vừa', mo: 'như ngày thường', a: 120, w: 90, lo: 2.3, hi: 4.2, r: 122 },
  dong: { vi: 'Giờ cao điểm', mo: 'xe máy đặc đường', a: 330, w: 110, lo: .9, hi: 4.5, r: 112 }
};
