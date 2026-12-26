// giaidoan.js: năm giai đoạn học và sổ đăng ký nội dung. Từ vựng nằm ở nd1.js, nd2.js...
'use strict';

// band là mục tiêu thiết kế, không phải điểm thi. Giai đoạn = số bằng đang có + 1
const GD = [null,
  { n: 1, ten: 'Vào nghề', band: '4.0', map: ['TP.HCM', 'Hà Nội'], mini: ['hoiduong', 'veso'], hoc: 'Chỉ đường, con số, giá tiền, việc hằng ngày' },
  { n: 2, ten: 'Quen đường', band: '5.0', map: ['Đà Lạt'], mini: ['dicho', 'hangrong'], hoc: 'Quá khứ, tương lai, so sánh, xin phép' },
  { n: 3, ten: 'Bắt chuyện', band: '6.0', map: ['Hội An'], mini: ['tuchoi', 'caphe'], hoc: 'Nêu lý do, kể chuyện, từ chối khéo' },
  { n: 4, ten: 'Vững tay', band: '6.5', map: ['Huế'], mini: ['suco', 'radio'], hoc: 'Câu điều kiện, nêu ý kiến, nói lại bằng cách khác' },
  { n: 5, ten: 'Bậc thầy', band: '7.0', map: ['Cần Thơ'], mini: [], hoc: 'Chủ đề trừu tượng, cụm từ tự nhiên, lập luận' }
];
const giaiDoan = () => Math.min(5, (Save.d.bang || 0) + 1);

const CD = { dilai: 'Đi lại', anuong: 'Ăn uống', suckhoe: 'Sức khoẻ', congviec: 'Công việc', giaoduc: 'Học hành', moitruong: 'Thời tiết, môi trường', congnghe: 'Công nghệ', vanhoa: 'Văn hoá', nhacua: 'Nhà cửa, đồ vật', connguoi: 'Con người, cảm xúc' };
const tu = (gd, cd, id, en, vi, ex, exv, ipa) => { item('tu', 'tu.' + id, en, vi, ex, exv, ipa); Object.assign(ITEMS['tu.' + id], { gd, cd }); };
// mỗi dòng: mã | tiếng Anh | nghĩa | câu ví dụ | nghĩa câu ví dụ
const tuBo = (gd, cd, s) => { for (const d of s.trim().split('\n')) tu(gd, cd, ...d.split('|').map(x => x.trim())); };

// kịch bản của mini game
const KICH = {};
const kich = (mini, gd, id, o) => { (KICH[mini] = KICH[mini] || []).push({ id, gd, ...o }); };

// chọn kịch bản hợp giai đoạn: thường lấy loại mới nhất, thỉnh thoảng gặp lại loại cũ
function kichHop(mini, gd, loc = () => true) { const L = KICH[mini].filter(k => k.gd <= gd && loc(k)), m = Math.max(...L.map(k => k.gd)); return pick(Math.random() < .7 ? L.filter(k => k.gd === m) : L); }

// n từ mới chưa gặp: giai đoạn thấp trước, trộn chủ đề, tối đa 3 từ một chủ đề
function tuMoi(n) {
  const max = giaiDoan(), L = Object.values(ITEMS).filter(i => i.g === 'tu' && i.gd <= max && !Save.d.it[i.id]).map(i => [i, i.gd * 10 + Math.random()]).sort((a, b) => a[1] - b[1]).map(x => x[0]), out = [], dem = {};
  for (const i of L) { if (out.length >= n) break; if ((dem[i.cd] || 0) >= 3) continue; dem[i.cd] = (dem[i.cd] || 0) + 1; out.push(i); }
  for (const i of L) { if (out.length >= n) break; if (!out.includes(i)) out.push(i); } return out;
}
