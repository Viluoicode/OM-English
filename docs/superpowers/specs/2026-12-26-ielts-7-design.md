# Thiết kế: Xe Ôm English hướng tới IELTS 7.0

## 1. Mục tiêu và giới hạn
- Người chơi đi từ mức cơ bản tới nội dung cỡ band 7.0 qua 5 giai đoạn (GĐ), mỗi GĐ mở khoá bằng bài thi.
- Band ghi trong game là **mục tiêu thiết kế**, không phải điểm thi. Game không được hứa "chơi xong đạt 7.0".
- Mạnh: Listening, từ vựng, phản xạ nói. Vừa: Reading ngắn. Nhẹ: Writing, chỉ có bài mẫu và bảng tự kiểm.
- Mọi câu, bài nghe, bài đọc đều **tự viết mới**, không chép từ đề thi hay sách.

## 2. Giai đoạn
GĐ = `Save.d.bang + 1`, tối đa 5. Không thêm trường lưu riêng, nên bằng đã có vẫn giữ nguyên giá trị.

| GĐ | Band | Cung | Ngữ pháp, chức năng | Mini game mở | Tổng mục từ cộng dồn |
|---|---|---|---|---|---|
| 1 | ~4.0 | TP.HCM, Hà Nội | chỉ đường, số, giá, hiện tại đơn | hoiduong, veso | 250 |
| 2 | ~5.0 | Đà Lạt | quá khứ, tương lai, so sánh, xin phép | dicho, hangrong | 500 |
| 3 | ~6.0 | Hội An | hiện tại hoàn thành, nêu lý do, kể chuyện, từ chối | tuchoi, caphe | 800 |
| 4 | ~6.5 | Huế | câu điều kiện, bị động, nói lại bằng cách khác | suco, radio | 1.150 |
| 5 | ~7.0 | Cần Thơ | chủ đề trừu tượng, collocation, nhượng bộ, đảo ý | tất cả ở mức khó | 1.500 |

Mốc 250 đã tính 137 mục đang có trong game.

### Điều kiện thi lên giai đoạn
| Bằng | Sao | Câu đã thuộc | Mini game đã qua | Áp dụng từ đợt |
|---|---|---|---|---|
| 1 | 15 | 30 | 3 | 1 |
| 2 | 40 | 90 | 8 | 2 |
| 3 | 80 | 200 | 15 | 3 |
| 4 | 140 | 350 | 25 | 5 |
| 5 (Tốt nghiệp) | 220 | 550 | 40 | 6 |

Chỉ nâng điều kiện khi nội dung GĐ đó đã có. Không bao giờ hạ `Save.d.bang` của người chơi cũ.

## 3. Mini game
Một ván có 5–8 bước, có thể thoát bất cứ lúc nào, không trừ tiền hay sao. Qua ván khi đúng từ 60%.

| Mã | Tên | Tình huống | Luyện |
|---|---|---|---|
| hoiduong | Hỏi đường | Khách bộ hành hỏi đường, bạn nhìn bản đồ rồi chỉ | nói chỉ đường |
| veso | Vé số | Phiên dịch hai chiều giữa người bán vé số và khách | số, giá, giải thích |
| dicho | Đi chợ | Mua theo danh sách, hỏi giá, trả giá, đếm tiền | số lượng, so sánh |
| hangrong | Hàng rong | Bán bánh mì, chè, nón lá cho khách | nghe đặt món, tả món |
| tuchoi | Từ chối khéo | Bị mời mua, rủ rê, nhờ quá đáng | từ chối đúng mức lịch sự |
| caphe | Cà phê vỉa hè | Trò chuyện theo chủ đề | Speaking Part 1, 2, 3 |
| suco | Xử lý sự cố | Xe hỏng, khách quên đồ, tính nhầm tiền | giải thích, xin lỗi, đề nghị |
| radio | Radio và bảng tin | Nghe bản tin, đọc tin ngắn | dạng câu hỏi Listening, Reading |

Người bán ngoài đời nói tiếng Việt, nên trong `veso` và `hangrong` bạn làm người phiên dịch. Hình ảnh người bán phải tôn trọng, không lấy nghề nghiệp hay hoàn cảnh ra đùa. `veso` ở GĐ 1–4 chỉ xoay quanh giao tiếp; không thưởng tiền trúng số trong game.

### Cách vào mini game
- Menu **Đời phố**: danh sách mini game, mục chưa mở ghi rõ cần bằng nào.
- Sau mỗi 2 cuốc, màn kết quả có nút "Có người vẫy bạn", bỏ qua được.
- Khi dạo phố có người đứng vỉa hè với dấu vàng; dừng gần là vào.

## 4. Vòng học
1. **Gặp**: "Từ hôm nay", mặc định 8 từ mới, chọn được 5, 8 hoặc 15.
2. **Dùng**: chọn câu → ghép câu → gõ → nói.
3. **Ôn**: lịch có sẵn trong `weak()` và `onTap()`.
4. **Thi**: cuối GĐ, 20 câu, đậu từ 16.

Với 1.363 mục mới: 8 từ/ngày cần khoảng 171 ngày; 15 từ/ngày cần khoảng 91 ngày.

**Mục tiêu ngày:** 2 cuốc, 1 mini game, 1 lượt Ôn 3 phút. Đủ cả ba thì chuỗi ngày +1. Nghỉ 1 ngày trong mỗi 7 ngày không làm mất chuỗi.

## 5. Tiêu chuẩn nội dung
- Mỗi mục: tiếng Anh, nghĩa Việt, câu ví dụ, nghĩa câu ví dụ, GĐ, chủ đề.
- Chủ đề: `dilai` `anuong` `suckhoe` `congviec` `giaoduc` `moitruong` `congnghe` `vanhoa` `nhacua` `connguoi`. Mỗi GĐ có ít nhất 6 chủ đề.
- Câu tiếng Việt tự nhiên, xưng "bạn", dấu câu đúng. Không dùng gạch ngang dài.
- Câu hỏi ba lựa chọn: đúng một đáp án đúng; hai đáp án sai phải sai rõ ràng, không phải "cũng tạm được".
- Độ dài câu ví dụ tối đa: GĐ1 10 từ, GĐ2 14, GĐ3 18, GĐ4 24, GĐ5 30.

## 6. Nguyên tắc kỹ thuật
- Mini game là **dữ liệu + hàm tạo bước**. Khung chung lo hiển thị, chấm, âm thanh, lưu. Nhờ vậy kiểm tra được bằng máy mà không cần nhìn hình 3D.
- Không gọi mạng ngoài. Micro, giọng Claude và lưu đám mây có thể vắng mặt; game vẫn phải chơi được trọn vẹn.
- AI chấm Speaking/Writing không nằm trong phạm vi 6 đợt này. Đợt 6 chỉ ghi lại kết quả tìm hiểu.
