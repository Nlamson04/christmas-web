# Chuyển động của Giáng sinh có em

| Cảnh | Chuyển động | Khi dùng cảm ứng hoặc giảm chuyển động |
| --- | --- | --- |
| Đầu trang | Nền làng, ánh đèn, năm, tiêu đề và tên hiện lần lượt. Lời dẫn và nút mở quà theo sau. Khi cuộn, chữ đi lên và khung hình nới nhẹ. | Bố cục điện thoại chừa phần trên cho cây và trăng. Chế độ giảm chuyển động hiện thẳng nội dung. |
| Bốn cảnh mùa đông | Giữ khung vòm trong khoảng 2,15 lần chiều cao cửa sổ. Chuyển ảnh bằng mặt nạ, đổi độ sáng và chú thích theo tiến độ. | Ảnh xếp lưới hoặc thành cột. |
| Chín biểu tượng | Trượt ngang đúng khoảng chênh giữa chiều rộng dải ảnh và phần nhìn thấy. Thanh vàng biểu thị tiến độ. | Một đến ba cột, cuộn dọc tự nhiên. |
| Lò sưởi và album | Ánh lửa biến thiên nhẹ. Chữ hiện theo từ. Cả 16 ảnh có trong luồng cuộn. Từng hàng mở mặt nạ từ trên xuống khi đến gần khung nhìn, 4 ảnh mỗi hàng ở màn hình rộng, 2 ảnh ở màn hình hẹp. | Cảm ứng có thể vuốt ảnh lớn. Chế độ giảm chuyển động bỏ hiệu ứng xuất hiện. |
| Điều ước | Ngôi sao sáng, đèn lần lượt bật, 19 hạt trang trí tỏa ra, bảng điều ước hiện sau khoảng một giây. | Chế độ giảm chuyển động mở bảng ngay. |
| Hộp quà | Hộp nâng lên, nơ và nắp tách riêng. Ánh vàng, phong bì, dấu sáp và tờ giấy chuyển động nối tiếp. Thư mở sau 3,52 giây. | Chạm để mở, có nút bỏ qua. Chế độ giảm chuyển động mở thẳng thư. |
| Lời hứa | Hình làng cuối trang di chuyển nhẹ, các nút đọc lại, mở lại, lưu và sao chép luôn sẵn có. | Giữ nội dung tĩnh và các chức năng chính. |

Một Lenis nhận thời gian từ GSAP ticker trên màn hình đủ rộng có chuột chính xác. ScrollTrigger nhận sự kiện cuộn, khôi phục khi đổi bố cục và chỉ đo lại sau khi phông chữ, nội dung hoặc kích thước thay đổi. Khung ghim tự chuyển về bố cục thường nếu không đủ chiều cao. Không dùng vòng requestAnimationFrame thứ hai để chạy Lenis.

Canvas tuyết có ba mức mật độ 45, 72 và 114 hạt, giới hạn mật độ điểm ảnh. Tuyết ngừng khi tab bị ẩn, mở hộp thoại hoặc bật giảm chuyển động. Nhạc tạm dừng khi ẩn trang. Khi vào trang, nhạc tự phát nếu trình duyệt cho phép. Nếu bị chặn, lần chạm hoặc nhấn phím đầu tiên sẽ thử phát lại. Nhạc đang tạm dừng theo lựa chọn của người xem vẫn tạm dừng khi họ quay lại tab. Âm chuông do Web Audio tạo tuân theo âm lượng, trạng thái phát và tắt tiếng. Mọi thiết lập chuyển động được dọn khi thay bố cục hoặc rời trang.

Đã bỏ thanh tiến trình và các liên kết chương ở đầu trang. Dữ liệu vị trí các chương chỉ đo lại khi bố cục thay đổi. Trong lúc cuộn, màn hình dùng dữ liệu đã đo để giữ đúng vị trí khi xoay hoặc đổi kích thước cửa sổ. Các lớp nền và chữ chuyển động được chuẩn bị trước. Vạch mảnh ở ngày và vạch trong khung vòm dùng scaleX thay cho thay đổi chiều rộng để hạn chế tính lại bố cục. Cỡ ảnh, số hạt tuyết và độ phân giải Canvas được giữ nguyên.
