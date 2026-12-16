# Môi trường triển khai

Dự án npm `christmas-with-you-2026` nằm trực tiếp trong thư mục CHRISTMAS WITH YOU — Giáng sinh có em. Trước khi triển khai có 16 ảnh JPEG và một MP3, chưa có dự án web tại đây. Thư mục ảnh và nhạc gốc được giữ nguyên.

- Windows, PowerShell, Node.js 26.13.0, npm 11.20.0. Vite 7.3.8, TypeScript 5.9, GSAP 3.15.1, Lenis 1.3.31 và các bộ chữ Fontsource cục bộ. Phiên bản khóa ở package-lock.json.
- Đã đọc kỹ năng chính `cinematic-gsap-lenis-motion-system`, demo, PROMPT và tài liệu tham chiếu từ `D:\src Code\AgentSkills\MengTo-Skills-reviewed\agent-skills\web-design`. Giữ nguyên kho kỹ năng.
- ImageGen tạo cảnh và tranh minh họa mới. Không đưa ảnh cặp đôi vào yêu cầu sinh ảnh. Sharp xử lý ảnh tại máy. Không tìm thấy ComfyUI ở các vị trí gốc ổ C và D đã kiểm tra. Không sử dụng khóa dịch vụ bên ngoài hay mua tài nguyên.
- Đã xác nhận Blender MCP kết nối phiên 5.3.1 có Artisan. Dựng hộp quà trong cảnh tách riêng và khôi phục cảnh cũ. Nguồn và các lớp ảnh được lưu bằng Blender 5.3.1 chạy nền trong phiên biệt lập. Dùng ảnh PNG trong suốt cho web. Không cần tải mô hình 3D trên điện thoại.
- Playwright 1.66.0 chạy Chromium với GPU. Đã có các dịch vụ khác trên cổng 5173 và 4173 nên dự án dùng 5186 cho phát triển, 4186 cho bản dựng. Cả hai chỉ lắng nghe 127.0.0.1.
- Không có triển khai công khai. Quyền dùng bản nhạc ngoài phạm vi cá nhân chưa được xác minh. Kiểm tra cảm ứng là mô phỏng, chưa chạy trên điện thoại vật lý.
