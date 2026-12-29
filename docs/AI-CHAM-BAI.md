# Nhờ Claude chấm bài viết và bài nói: tìm hiểu

Ngày: 2026-12-28. Đây chỉ là ghi chú, **game chưa có tính năng này**. Nguồn: tài liệu của nền tảng artifact về khả năng `sample`.

**Trang thử (2026-12-29):** `thu/gop-y.html`, kiểm bằng `node test/gopy.mjs` với Claude giả. Chưa có kết quả với Claude thật.

## Kết luận ngắn
Làm được. Trang có thể hỏi Claude bằng khả năng tên `sample`. Nhưng nên coi là phần thêm, vì không phải ai mở link public cũng dùng được.

## Cách hoạt động
- Khai báo thêm `sample` cho trang, giống cách game đã khai báo micro.
- Trang gọi `claude.use("sample")`. Kết quả là `null` thì ẩn nút, game vẫn chạy như cũ.
- Lần đầu gọi, người chơi được hỏi có đồng ý không. Chỉ nên gọi khi họ bấm nút, không tự gọi.
- Mỗi lần gọi không nhớ lần trước, nên phải gửi kèm đề, bài viết và cách trả lời mong muốn.

## Ai dùng được
- Người đang mở trang mà nền tảng cho phép và đã đồng ý. Khi không được cấp quyền, lỗi trả về là `not_granted`.
- Mỗi lần gọi tính vào hạn mức Claude của **người đang mở trang**, không phải của chủ trang.
- Có giới hạn số lần (`rate_limited`), lúc đó phải ngừng gọi và báo người chơi thử lại sau.
- **Chưa rõ:** khách mở link public mà không đăng nhập có dùng được không. Phải thử bằng tài khoản khác trước khi hứa với người chơi.

## Rủi ro
- **Điểm không chính xác:** không hiện band IELTS. Chỉ nên nhận góp ý theo bốn tiêu chí, mỗi góp ý trích đúng câu trong bài.
- **Bài viết là dữ liệu người chơi gõ:** phải nói rõ trước khi gửi đi. Câu trả lời của Claude phải qua `esc()` trước khi hiện.
- **Bài nói:** chỉ gửi được phần chữ máy nghe ra, nên không góp ý được phát âm.

## Nếu làm thì làm theo thứ tự
1. Trang thử riêng có một ô viết và nút "Nhờ góp ý", mở bằng tài khoản chủ, tài khoản khác và cửa sổ ẩn danh.
2. Nếu ổn, thêm nút vào Góc viết sau khi người chơi đã tự kiểm. Chỉ hiện khi `sample` dùng được.
3. So góp ý của Claude với người giỏi IELTS trên khoảng 10 bài trước khi mở cho mọi người.
