# Christmas with You 2026 · Giáng sinh có em

Món quà Giáng sinh dành riêng cho **Lê Hoài Anh**. Trang mở đầu ở ngôi làng tuyết, đi qua những biểu tượng Giáng sinh, góc lò sưởi, album 16 ảnh, cây điều ước và hộp quà. Lá thư nằm bên trong hộp. Cuối hành trình có một tấm thiệp có thể lưu về máy.

https://christmas-web-beige.vercel.app

## Xem trên Windows

Nhấp đúp **Mo-thiep.cmd** trong thư mục này để mở [bản hoàn chỉnh](http://127.0.0.1:4186/). Khi tệp lệnh mở máy chủ mới, giữ cửa sổ đó trong lúc xem. Dừng bằng Ctrl+C. Tệp này dùng Node.js và các gói đã cài tại dự án. Trang được phục vụ qua HTTP trên chính máy này.

- Chọn **Mở món quà của anh** ở trang đầu để đi thẳng đến hộp quà. Chạm hộp hoặc bấm **Mở quà của anh**. Có thể bấm **Đọc thư ngay** trong khi hộp đang mở.
- Trang tự yêu cầu phát bài hát khi mở hoặc tải lại. Nếu trình duyệt chặn phát có tiếng, hãy chạm vào trang hoặc nhấn một phím để nghe. Nốt nhạc cho phép tạm dừng và phát tiếp. Nút bên cạnh chỉnh âm lượng, tắt tiếng, tuyết và giảm chuyển động. Trang giữ lựa chọn tắt tiếng và âm lượng của bạn trên trình duyệt này.
- Cuộn dọc để đi qua các chương. Đầu trang chỉ giữ tên thiệp và cụm điều khiển. Nhấp tên thiệp để trở về đầu.
- Album có sẵn cả 16 ảnh. Bấm một tấm để xem lớn. Dùng phím ← →, các nút mũi tên hoặc vuốt ngang để xem tiếp. Phím Esc đóng khung đang xem.
- Chạm ngôi sao, viết điều ước rồi lưu. **Xóa** gỡ điều ước đã lưu khỏi trình duyệt đó.
- Chọn **Lưu thiệp Giáng sinh** để tạo PNG 1800 × 1080. Tệp đã kiểm tra nằm ở [reports/postcard.png](reports/postcard.png).

## Chỉnh lời và ảnh

[personalization.ts](src/data/personalization.ts) chứa tên, tên gọi ngắn, lời chúc, ngày đích, thư, chữ ký, lời trên thiệp và đường dẫn nhạc. [memories.ts](src/data/memories.ts) chứa thứ tự, chú thích và mô tả ảnh. Không suy đoán tên người gửi. Muốn ký tên mình, thay giá trị `senderName`. Các mô tả biểu tượng nằm ở [symbols.ts](src/data/symbols.ts).

Sau khi sửa, chạy `npm run build` trong thư mục dự án và tải lại trang xem trước. Khi phát triển, chạy `npm run dev` và mở [cổng 5186](http://127.0.0.1:5186/). Nếu sửa phần HTML dựng sẵn hoặc dữ liệu của nó, khởi động lại dev server để đọc lại cấu hình Vite. Khi chuyển máy, dùng Node 26 và `npm ci` để cài lại từ tệp khóa nếu cần. Có thể chạy riêng `npm run preview` sau khi build.

## Tài nguyên và quyền riêng tư

- `photos/` và `audio/` giữ nguyên các bản gốc. `node scripts/personal.mjs` tạo lại bản WebP, kích thước ảnh và bản sao MP3. Nếu thay bộ ảnh, kiểm tra đối chiếu mã ảnh sau khi sắp xếp tên tệp. Không chạy lại nếu chỉ đổi lời chúc.
- `references/` giữ ảnh tạo cho dự án và mô tả tạo ảnh. `scripts/images.mjs` và `scripts/symbols.mjs` chuyển chúng thành WebP. Có thể mở [Christmas-present.blend](blender/Christmas-present.blend) bằng Blender 5.3.1. Ba ảnh nền trong suốt của hộp ở `public/assets/decorations/`.
- `dist/` chứa **ảnh cá nhân, thư và nhạc**. Các ảnh chụp kiểm thử cũng có thông tin riêng tư. Không tải các thư mục này lên dịch vụ công khai khi chưa có sự đồng ý và quyền sử dụng. MP3 do chủ dự án cung cấp cho bản riêng tư. Chưa xác minh giấy phép phát hành công khai bản ghi.
- `noindex` giúp hạn chế lập chỉ mục. Bất cứ ai có quyền truy cập máy chủ vẫn có thể mở tài nguyên. Địa chỉ 127.0.0.1 dùng trên máy đang chạy, không phải đường dẫn để gửi từ xa.
- Không có máy chủ nhận điều ước, quảng cáo hay dịch vụ thống kê. Điều ước nằm trong localStorage với khóa `christmas-26.wish`. Người dùng chung hồ sơ trình duyệt có thể xem. Xóa dữ liệu trang sẽ xóa điều ước. Cổng 4186 và 5186 lưu dữ liệu riêng biệt.
- Ngày đích là 00 giờ 00 ngày 25/12/2026 ở Việt Nam. Sau ngày 25 trang chuyển sang lời nhắn, vẫn giữ nguyên quà và ảnh.

## Kiểm tra lại

Dùng `npm run lint`, `npm test` và `npm run build` để kiểm tra mã nguồn và dựng trang. Khi bản preview đang chạy, dùng `npm run qa` cho thao tác, `npm run qa:scenes` để chụp sáu cỡ màn hình và `npm run qa:perf` để đo. Dùng `npm run qa:journey` để kiểm tra cuộn hết trang rồi quay lại ba lượt. Playwright cần Chromium, có thể cài lại bằng `npx playwright install chromium`. `npm run manifest` cập nhật danh mục tệp. Xem [QA_REPORT.md](QA_REPORT.md), [ảnh chụp](screenshots/) và [danh mục tài nguyên](ASSET_MANIFEST.json).
