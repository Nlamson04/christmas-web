# Kiểm tra bàn giao ngày 17/12/2026

Trang [Giáng sinh có em](http://127.0.0.1:4186/) đã qua kiểm tra mã, sáu mốc thời gian, 12 nhóm tương tác và sáu kích thước màn hình. Trang hiện đủ 16 ảnh theo từng hàng và không còn mục lục hay vạch tiến độ ở đầu trang. Nút nhạc, cài đặt và liên kết về đầu vẫn hoạt động.

## Hiệu năng cuộn

So với 34,5 FPS ở phép đo trước, bảng dưới đây ghi ba lần chạy lại cùng quy trình trên bản dựng mới. Mỗi lần dùng tiến trình Chromium mới, máy chủ loopback, AMD Radeon 610M và chế độ tăng tốc GPU. Trên desktop gửi 18 xung bánh xe 146 px, mỗi xung cách nhau ít nhất 86 ms. Trên điện thoại mô phỏng dùng cuộn tự nhiên đến 2600 px. Mỗi cửa sổ đo dài khoảng 2,3 giây, dùng thời gian giữa các khung requestAnimationFrame. Tốc độ này phản ánh trình duyệt kiểm thử, không bảo đảm tốc độ trên mọi thiết bị.

| Lượt | Khung nhìn | FPS khi cuộn | 95% khung trong | Khung lâu nhất | LCP | CLS | Tải ban đầu |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [1](reports/run-1.json) | 1440 × 900 | 54.8 | 33.3 ms | 100 ms | 2132 ms | 0.0087 | 1.76 MB |
| [1](reports/run-1.json) | 390 × 844 | 58.3 | 16.8 ms | 50 ms | 852 ms | 0.0036 | 1.48 MB |
| [2](reports/run-2.json) | 1440 × 900 | 58.7 | 16.8 ms | 50 ms | 2608 ms | 0.0251 | 3.13 MB |
| [2](reports/run-2.json) | 390 × 844 | 57.8 | 16.8 ms | 66.6 ms | 956 ms | 0.0039 | 1.48 MB |
| [3](reports/run-3.json) | 1440 × 900 | 57.4 | 16.8 ms | 83.3 ms | 1960 ms | 0.0110 | 1.76 MB |
| [3](reports/run-3.json) | 390 × 844 | 57.8 | 16.8 ms | 50 ms | 860 ms | 0.0034 | 1.48 MB |

Trung vị desktop đạt **57.4 FPS**, điện thoại mô phỏng đạt **57.8 FPS**. Trong các lượt đo này trình duyệt chặn nhạc có tiếng trước thao tác, chưa tải MP3. Nếu cho phép tự phát thì bản nhạc có thể cần thêm khoảng 3,87 MB. Dung lượng đầu trang cũng thay đổi theo thời điểm trình duyệt nạp tranh minh họa.

### Thử cuộn toàn trang

Ba vòng xuống cuối trang và quay về đầu ở 1440 × 900 với mật độ cuộn cao hơn phép đo trên. Mỗi bước là 390 px, khoảng cách tối thiểu 95 ms. Xem [dữ liệu hành trình](reports/journey.json).

| Vòng | Xuống | Lên |
| --- | --- | --- |
| 1 | 45.4 FPS | 56.3 FPS |
| 2 | 60 FPS | 60 FPS |
| 3 | 60 FPS | 60 FPS |

Lượt đầu vẫn có đoạn khựng ở vùng chuyển từ album đến điều ước và quà, khung dài nhất 666.6 ms. Sau khi trình duyệt đã dựng các cảnh, lượt lặp đạt 60 FPS. Cả sáu lượt đều có một canvas, hai khung ghim và 16 ảnh, không có ảnh hỏng. Số bộ lắng nghe và dung lượng bộ nhớ không tăng liên tục qua ba vòng. Không lấy được trực tiếp số ScrollTrigger từ bản build. Kết quả chưa đủ để loại trừ mọi rò rỉ bộ nhớ.

### Cách sửa

- src/motion.ts đo vị trí chương lúc bố cục thay đổi. Trước đây mỗi lần cuộn đều đọc lại tọa độ cho cả chương và liên kết. Vạch trong khung ảnh dùng scaleX, không đổi width. Album hiện từng hàng, không chạy đồng thời 16 chuyển động.
- src/style.css chuẩn bị lớp nền và chữ trước lần cuộn đầu. Khu minh họa dùng IntersectionObserver để chỉ chuẩn bị lớp ngang ở gần khung nhìn. Ánh đèn và mặt nạ cây dùng SVG. Giữ ảnh, lớp hộp, mật độ tuyết, DPR canvas và hiệu ứng chuyển cảnh. Xem [so sánh thử nghiệm](reports/experiments.json) và [mẫu trace khi tìm lỗi](reports/trace.json).
- src/render.ts, src/album.ts, src/main.ts và src/mobile.css bỏ phần điều hướng cùng nút mở rộng album. Không còn ẩn ảnh thứ năm trở đi. Ảnh vẫn tải lười và mở được ở kích cỡ lớn.
- src/audio.ts thử phát khi tải trang. Nếu bị từ chối, thử lại khi chạm, nhấp hoặc nhấn phím hợp lệ. Chủ động tạm dừng sẽ hủy mọi lần thử lại do cử chỉ.
- tests/scenes.mjs chờ hiệu ứng chữ kết thúc, thay vì đo vào một thời điểm cố định khi GPU đang bận. Ảnh album riêng chỉ chụp phần nội dung để thanh cố định không che ảnh lúc ghép khung dài. Các ảnh theo khung nhìn vẫn giữ nguyên giao diện.

## Công cụ, kỹ năng và tài nguyên

Đã dùng PowerShell, Node, npm, Vite, TypeScript, ESLint, Sharp, ImageGen, Blender MCP và Blender 5.3.1 chạy nền, Playwright với Chromium 160.0.8195.19. Các kỹ năng đã áp dụng gồm `cinematic-gsap-lenis-motion-system` cho phương pháp chính, `gsap-scrolltrigger-storytelling`, `horizontal-scroll-scenes`, `masked-reveal`, `imagegen` và `browser-real-world-qa`. Phần chuyển động dùng thư viện cài ở dự án. Không sửa kho kỹ năng. Bản cập nhật áp dụng thêm gsap-performance để hạn chế thay đổi bố cục và chuẩn bị lớp chuyển động.

Tạo tám cảnh gốc có hai kích cỡ WebP, chín tranh biểu tượng nền trong, 13 SVG, một tệp Blender và ba lớp PNG độc lập. Mười sáu ảnh thực có bản xem lớn và bản thu nhỏ, đều đã kiểm tra không còn EXIF ở WebP. Kiểm tra bằng SHA-256 cho thấy 78 tài nguyên công khai trong bản dựng trùng khớp danh mục. MP3 tại dist trùng bản người dùng cung cấp. [Danh mục tài nguyên](ASSET_MANIFEST.json) có 99 mục gồm cả nguồn minh họa, vật liệu bàn giao và giấy phép kèm theo.

Cảnh CY26_Atelier trong Blender có 102 đối tượng lưới với vật liệu có sẵn. Artisan ghi nhận 48 bề mặt sao trang trí hở và 102 lưới không trải UV. Các ngôi sao là chi tiết phẳng và bề mặt dùng màu vật liệu trực tiếp. Không có lưới suy biến, thiếu vật liệu hay pháp tuyến bị đảo trong phép kiểm tra. Kết quả dùng cho hình kết xuất, không dùng làm mô hình in 3D. Đã xem [hộp quà ghép lớp](reports/present.png).

## Các lỗi đã xử lý từ bản đầu

| Mức | Hiện tượng và nguyên nhân | Cách sửa và kiểm tra |
| --- | --- | --- |
| P1 | Khi đổi từ 1440 sang 390 trong lúc ảnh tải, hai vị trí ghim cũ có thể bị giữ lại. Lịch cập nhật ảnh dùng chung bộ hẹn giờ với việc dựng lại bố cục. | `src/motion.ts` tách bộ hẹn giờ, nhớ chương và tỉ lệ đọc, hủy ngữ cảnh cũ. Kiểm tra ghim 2 → 0 → 2, giữ chương quà và bật tắt giảm chuyển động. |
| P1 | Cuộn từ menu điện thoại tới Điều ước đôi lúc dừng ở album. Đo lại bố cục ngay khi từng ảnh tải xong làm gián đoạn cuộn tự nhiên. | Giữ kích thước ảnh từ HTML và CSS. Chỉ đo lại sau tải trang, phông chữ và thay đổi bố cục, hủy lần đo chờ khi điều hướng. Thử lại mở sao, lưu, tải lại và xóa điều ước. |
| P2 | Dấu đóng bị lệch và che nội dung thư khi cuộn. SVG nhận cùng lớp CSS với nút. | `src/render.ts` đổi lớp icon và thêm thanh ngày. `src/style.css` cố định cả thanh riêng. Kiểm tra đầu thư, cuối thư, Escape và trả tiêu điểm. |
| P2 | Trên điện thoại, mặt trăng bị cắt và đỉnh cây sát nút nhạc. Chi tiết cành thông phụ cạnh ngày quá nổi. | `src/mobile.css` đổi điểm cắt và độ mờ. Xem lại các ảnh ở 375, 390 và 768 px. |
| P3 | Ba đường dẫn nền trong HTML tạo cảnh báo khi build. | Đưa URL vào CSS để Vite xử lý đường dẫn tương đối. Dựng lại, xem nơ, nền hộp và giấy thư. |
| P3 | Phép thử kéo thanh cuộn ban đầu có thể lẫn quán tính bánh xe. | `tests/performance.mjs` mở trang mới trước khi kéo thật. Kiểm tra tọa độ dọc từ 0 đến 6612 px. |

## Các phép thử đã chạy

- `npm run lint`, `npm test`, `npm run build` gồm kiểm tra kiểu, `npm run manifest` và `node scripts/open.mjs --check` đều hoàn tất. Đã thử máy chủ dev và preview trên địa chỉ loopback.
- `npm run qa` đạt 12/12 nhóm. Đã thử cuộn chậm, nhanh, ngược, đổi chương, tải lại ở vị trí sâu, đổi kích thước, cuộn ngang, thao tác cảm ứng, sao, lưu và xóa, bàn phím, vuốt ảnh, nhấp mở quà liên tiếp, bỏ qua, đọc, đóng và mở lại, tải PNG và sao chép. Kiểm tra tắt JavaScript vẫn đọc được nội dung và thư. Kiểm tra chế độ giảm chuyển động không ghim và mở thư ngay.
- Đã chạy nhạc trong hai cấu hình Chromium cho phép và chặn tự phát. Xác nhận thời gian phát tăng sau tải lại hoặc lần chạm đầu, thay đổi âm lượng, tắt tiếng, tạm dừng, phát tiếp. Chưa đánh giá chất lượng âm thanh bằng tai.
- Kiểm tra các mốc giờ Việt Nam trong tháng 12 bằng đồng hồ giả lập, kể cả khi trình duyệt đặt ở múi giờ Los Angeles. Sáu ca biên trong Node đều đạt. Không có giá trị đếm âm.
- Giả lập ba phản hồi 404 cho ảnh thu nhỏ, lớp hộp và nhạc, cùng tình huống chặn localStorage. Lỗi chủ động tạo được ghi riêng ở `expected` của [browser.json](reports/browser.json). Không có lỗi console ngoài các trường hợp này hay yêu cầu tới dịch vụ ngoài trong lượt kiểm tra bình thường.
- `npm run qa:scenes` ghi 112 ảnh ở 1920 × 1080, 1440 × 900, 1280 × 720, 768 × 1024, 390 × 844 và 375 × 812. Có ảnh trước và trong khi mở hộp, đầu và cuối thư. Sáu kích thước đều không phát hiện tràn ngang toàn trang, thiếu ảnh đã tải hay tiêu đề chưa hiện. Xem [số liệu](reports/scenes.json), [tổng quan máy tính](reports/review-1440x900.jpg), [tổng quan điện thoại](reports/review-390x844.jpg) và [ảnh gốc](screenshots/).
- [Thiệp PNG](reports/postcard.png) tải qua nút thực, 1800 × 1080, 3.492.392 byte. Đã giải mã bằng Sharp, kiểm tra độ biến thiên màu và nhìn lại tên, ngày, lời chúc, chữ ký.

## Phạm vi

Chưa thử trên điện thoại thật, Safari, Firefox, trình đọc màn hình hoặc mạng di động. Một số trình duyệt di động có thể để hệ điều hành quản lý âm lượng hoặc yêu cầu lưu từ giao diện xem ảnh. Chưa kiểm chứng quyền phát hành bản ghi nhạc ra công chúng. Ảnh và thư có trong bản dựng, không công khai máy chủ. `noindex` không khóa truy cập. Điều ước được lưu cục bộ và có thể đọc từ cùng hồ sơ trình duyệt.

