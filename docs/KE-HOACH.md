# Kế hoạch tổng và cách để Claude tự chạy

Đọc theo thứ tự: file này → [thiết kế](superpowers/specs/2026-12-26-ielts-7-design.md) → kế hoạch của đợt đang làm.

## Tiến độ

| Đợt | Kế hoạch | Nhánh | Trạng thái |
|---|---|---|---|
| 1 | [Khung mini game, Hỏi đường, Vé số](superpowers/plans/2026-12-26-ielts-dot-1.md) | `dot-1` | xong |
| 2 | [Mục tiêu ngày, Đi chợ, Hàng rong](superpowers/plans/2026-12-26-ielts-dot-2.md) | `dot-2` | xong |
| 3 | [Từ chối khéo, Cà phê vỉa hè](superpowers/plans/2026-12-26-ielts-dot-3.md) | `dot-3` | xong |
| 4 | [Sự cố, Radio và bảng tin](superpowers/plans/2026-12-26-ielts-dot-4.md) | `dot-4` | xong |
| 5 | [Cung Cần Thơ, Bằng 4](superpowers/plans/2026-12-26-ielts-dot-5.md) | `dot-5` | đã lên main |
| 6 | [Thi thử, Writing, Tốt nghiệp](superpowers/plans/2026-12-26-ielts-dot-6.md) | `dot-6` | đã lên main |

Trạng thái: `chưa làm` → `đang làm` → `chờ duyệt` → `đã lên main`.

## Câu lệnh để dán

```text
Trong repo Viluoicode/OM-English: chạy git fetch, mở nhánh dot-N có số lớn nhất (chưa có thì mở nhánh ke-hoach-ielts, không còn nữa thì main). Đọc docs/KE-HOACH.md ở nhánh đó rồi làm đợt kế tiếp chưa xong, theo đúng mục "Quy trình một đợt". Tự làm hết đợt, không hỏi lại những gì kế hoạch đã quyết. Không merge vào main và không cập nhật game public.
```

Muốn chạy nhiều đợt liền, thêm câu: `Xong một đợt thì làm tiếp đợt sau, tới khi hết đợt 6 hoặc gặp việc phải dừng và hỏi.`

Trước khi rời máy: chọn chế độ **Auto** cạnh ô nhập tin (nếu tài khoản có), để Claude không dừng lại chờ bạn bấm cho phép.

## Quy trình một đợt
1. `git fetch origin`. Đọc bảng Tiến độ ở nhánh `dot-N` có số lớn nhất, vì bảng ở `main` có thể cũ hơn. Chọn đợt nhỏ nhất có trạng thái `đang làm`, nếu không có thì `chưa làm`.
2. Nhánh `dot-N` đã có trên GitHub thì làm tiếp từ đó. Chưa có thì tạo từ `dot-(N-1)` nếu nhánh đó chưa vào `main`, ngược lại từ `main`. Đợt 1 tạo từ `ke-hoach-ielts`, hoặc từ `main` nếu kế hoạch đã vào `main`.
3. Đổi trạng thái thành `đang làm`, rồi làm từng task theo thứ tự. Xong bước nào đánh dấu `[x]` bước đó trong file kế hoạch.
4. **Hết mỗi task:** chạy kiểm tra của task, commit, `git push -u origin dot-N`. Máy ảo bị thu hồi thì mất tối đa một task.
5. Hết đợt: chạy toàn bộ `npm test`, xem ảnh chụp màn hình ở cỡ 1280x720 và 390x844, tự review diff của cả đợt, sửa lỗi nặng.
6. Đổi trạng thái thành `chờ duyệt`, push, rồi báo cáo: đã làm gì, bằng chứng kiểm tra, chỗ còn yếu, việc chưa kiểm tra được.

## Được tự quyết
Tên câu thoại, màu sắc, bố cục nhỏ, cách viết hàm, thêm test, sửa lỗi do chính đợt đó gây ra.

## Phải dừng và hỏi
- Merge vào `main`, cập nhật game public, xoá nhánh, xoá artifact.
- Thay đổi có thể làm mất tiến độ người chơi.
- Thêm thư viện, gọi dịch vụ ngoài, thêm quyền (capability) cho artifact.
- Kế hoạch mâu thuẫn với code tới mức phải đổi thiết kế.

Trong lúc chờ trả lời, làm tiếp những task không phụ thuộc vào câu hỏi đó.

## Khi bị kẹt
Một lỗi sửa 3 lần chưa xong: ghi vào mục "Nhật ký" bên dưới (triệu chứng, đã thử gì), bỏ qua task đó nếu task sau không cần nó, và làm tiếp. Không tắt test, không hạ chỉ tiêu nội dung để cho qua. Thiếu số lượng thì ghi đúng số thật.

## Ràng buộc chung cho mọi đợt
- JS thường, dùng chung một phạm vi, thêm file phải thêm vào `MODULES` trong `scripts/build.mjs`. Không thêm thư viện chạy trong game.
- `dist/index.html` tối đa 4 MB (hiện 2,57 MB).
- Bản lưu cũ phải mở được: trường mới trong `Save.d` luôn có giá trị mặc định và được xử lý trong `Save.merge`.
- Bản lưu JSON với đủ 1.500 mục phải dưới 200.000 ký tự.
- Mọi thứ bấm được bằng chuột, phím và cảm ứng; nút cảm ứng cao từ 44px.
- Chữ đưa vào HTML phải qua `esc()`, trừ HTML do game tự viết.
- Commit bằng tiếng Anh, có dòng ghi công theo cấu hình của phiên. Không ghi thông tin cá nhân.
- Mỗi lệnh kiểm tra nên xong trong khoảng một phút; các test độc lập chạy song song, tối đa 4 trình duyệt cùng lúc.

## Nhật ký
**Đợt 1 (2026-12-26), xong.** Khác kế hoạch ở ba chỗ:
- Bài thi Bằng 1 có 10 câu từ vựng (kế hoạch ghi 8), để 10 câu dạng cũ + 10 = 20.
- Menu chính chia hai cột, vì bảy nút xếp một cột tràn màn hình cao 720.
- `tao()` nhận thêm lựa chọn của ván và trả được `{ nv, buoc }`, vì mỗi kịch bản có người khác nhau.

**Đợt 2 (2026-12-26), xong.** Khác kế hoạch ở bốn chỗ:
- Kịch bản giai đoạn 2 nằm ở `kb2.js`, tách khỏi `nd2.js`, vì chúng dùng hàm của `mg-veso.js` nên phải nạp sau.
- Ôn 3 phút chỉ tính vào mục tiêu ngày khi làm từ 5 câu, để không bấm vào rồi thoát ngay.
- Đi chợ có thể gặp ngoài phố, Hàng rong thì chỉ mở từ Đời phố vì bạn là người bán.
- Trả giá thấp quá thì cô Ba từ chối lịch sự, câu đó tính sai nhưng ván vẫn đi tiếp.

**Đợt 3 (2026-12-26), xong.** Khác kế hoạch ở bốn chỗ:
- Kịch bản giai đoạn 3 của bốn mini game cũ nằm ở `kb3.js`, chuyện của khách nằm ở `chuyen.js`, để `lang.js` không phình to.
- Chuyện của khách chỉ tính một hồi khi người chơi đã trả lời, nên bỏ cuốc giữa chừng không mất hồi nào. `Save.d.gap` lưu số hồi đã nghe, không phải số cuốc.
- Từ chối khéo có thể gặp ngoài phố; Cà phê vỉa hè chỉ mở từ Đời phố vì mỗi ván dài vài phút.
- Cà phê vỉa hè luôn tính là qua khi đi hết bài, vì game không chấm bài nói dài.

**Đợt 4 (2026-12-27), xong.** `dist/index.html` nặng 2,18 MB. 351 mục mới, cộng dồn 1.174. Khác kế hoạch ở năm chỗ:
- Việc 1 tới 4 nằm chung một commit, vì radio, sự cố và Part 3 cùng sửa `mini.js`.
- Kịch bản sự cố nằm ở `kb4.js`. Hội thoại rẽ nhánh nối thêm bước theo câu đã chọn, nên trả lời vụng thì ván dài hơn một lượt.
- Radio có hai chế độ: luyện (dừng, lùi, nghe lại) và thi thử (chỉ nghe một lần). Máy không có giọng đọc thì hiện chữ của câu đang phát.
- Cà phê vỉa hè từ giai đoạn 4: khoảng hai phần ba số ván là thẻ Part 2 rồi bốn câu Part 3 cùng chủ đề, số còn lại như cũ.
- Bằng 4 chưa có, đợt 5 mới thêm. Nội dung tiếng Anh mới chỉ tự đọc lại, chưa có người khác xem.

**Đợt 5 (2026-12-27), xong.** `dist/index.html` nặng 2,50 MB. 350 mục mới, cộng dồn 1.524. Ghi chú:
- Kịch bản giai đoạn 5 và 12 bộ Speaking Part 2 + Part 3 nằm ở `kb5.js`, bài nghe và bài đọc ở `bai5.js`, cung Cần Thơ ở `cantho.js`.
- Cung có sông (Huế, Cần Thơ): khoảng nửa số cuốc có câu chỉ đường qua cầu, để mẫu câu này không quá hiếm mà cũng không lặp.
- Đề Bằng 4 lấy bài nghe và bài đọc giai đoạn 4, vì người thi chưa mở nội dung giai đoạn 5.
- Tiếng Anh giai đoạn 5 chưa có người khác xem. Danh sách cần nhờ xem: `docs/CAN-NGUOI-XEM.md`.
- Chưa đo được: giọng đọc thật, micro thật, độ mượt trên máy có card đồ hoạ.

**Đợt 6 (2026-12-28), xong.** `dist/index.html` nặng 2,57 MB. Ghi chú:
- **Thi thử** mở từ Bằng 3: 2 bài nghe, 2 bài đọc, 7 câu nói. Nghỉ giữa chừng vẫn làm tiếp được. Kết quả chỉ là số câu đúng.
- **Góc viết:** 24 đề. Bản nháp nằm ở khoá riêng `xeom-english-viet`, tối đa 5 bài, chỉ trên máy đó, không đồng bộ.
- **Tốt nghiệp** là mức `BANG[5]` không mở cung mới. `giaiDoan()` vẫn dừng ở 5.
- **Cân chỉnh:** `test/nguoichoi.mjs` cho người đúng 75% lên Bằng 1 khoảng ngày 10, tốt nghiệp khoảng ngày 127; người 90% khoảng ngày 70, người 60% khoảng ngày 338. Trong khoảng mục tiêu nên giữ nguyên mọi con số. Đây là mô phỏng với giả định ghi trong file, chưa phải người thật.
- **Chơi bằng phím và chạm thật** (`test/that.mjs`) qua ván đầu của cả 8 mini game. Mỗi ván đều trả lời đúng, cảnh 3D không chạy. Tìm được năm chỗ và đã sửa: Cà phê vỉa hè bị kẹt khi micro không chạy; chọn nói không cần micro thì màn hình vẫn hiện nút micro; nút Nói xong mờ mà không nói vì sao; bấm Kiểm tra khi chưa ghép câu hoặc giỏ trống thì không có gì xảy ra; ô gõ trống cũng vậy.
- Nhờ Claude chấm bài: xem `docs/AI-CHAM-BAI.md`, chưa viết code.
- Chưa kiểm được: giọng đọc thật, micro thật, độ mượt trên máy có card đồ hoạ, và tiếng Anh của 24 bài mẫu chưa có người khác xem.
