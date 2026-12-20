# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa và CSS3 thuần hiện đại (`index.html`, `css/style.css`).

## 2. Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)
- **Thư mục:** `ex24/`
  - `ex24/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section class="pricing-grid">`, 3 thẻ `<article class="plan">` với gói giữa `<article class="plan hot">`, `<footer>`), khai báo `<meta name="viewport">`, `<meta name="description">` và `<meta name="theme-color">` cho Light/Dark mode.
  - `ex24/css/style.css`: Dùng hoàn toàn **CSS thuần (không nạp Bootstrap)**; khai báo `color-scheme: light dark;` và toàn bộ màu sắc/bóng đổ trong `:root` (kèm `@media (prefers-color-scheme: dark)`). Lưới 3 cột `repeat(3, 1fr)` với ba thẻ cao bằng nhau nhờ Flexbox dọc (`flex-direction: column`) và `ul.plan-features { flex: 1; }` giúp 3 nút nằm thẳng hàng ở đáy. Gói nổi bật `.plan.hot` ở giữa được nhấn mạnh bằng `border: 2px solid #4f46e5`, `transform: translateY(-10px)` và `box-shadow` màu `rgba(79, 70, 229, 0.22)`.
  - `docs/ex24-preview.png`: Ảnh chụp giao diện minh họa đặt tách riêng khỏi thư mục bài làm `ex24/`.
- **Chi tiết nội dung theo đề cập nhật (10/12/2026):**
  - **Starter (`CƠ BẢN`):** `0 đ` — `12 bài HTML/CSS`, `Video hướng dẫn`, `Hỗ trợ qua email`, nút `Bắt đầu`.
  - **Pro (`PHỔ BIẾN NHẤT` — `.plan.hot`):** `499 k/tháng` — `30 bài HTML/CSS/JS`, `Bootstrap 6`, `Chấm bài + phản hồi`, `Hỗ trợ 1-1`, nút `Đăng ký ngay` (`#4f46e5`, chữ trắng).
  - **Team (`NÂNG CAO`):** `1.2 tr/tháng` — `Mọi quyền lợi gói Pro`, `Dự án nhóm`, `Mentor riêng`, nút `Liên hệ`.

![Giao diện Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp](docs/ex24-preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<ul>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, `<meta name="theme-color">`.
- **CSS3**: CSS Custom Properties (`:root` + `color-scheme: light dark`), CSS Grid (`repeat(3, 1fr)`), Flexbox dọc (`flex: 1`), `transform: translateY(-10px)`, `@media (prefers-reduced-motion: reduce)`, Responsive (`@media (max-width: 768px)` chuyển về 1 cột và bỏ `translateY` của gói Pro).

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex24/` (hoặc mở `ex24/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Kiểm thử
- [x] **Hiển thị Desktop (`1080×680`)**: Kiểm tra bằng Microsoft Edge headless — hiển thị đúng 3 cột đều nhau, thẻ `Pro` ở giữa có viền `2px solid #4f46e5`, nâng `translateY(-10px)` với bóng đổ `rgba(79, 70, 229, 0.22)`, 3 nút bấm (`Bắt đầu`, `Đăng ký ngay`, `Liên hệ`) thẳng hàng ngang ở đáy, footer căn thẳng với mép lưới chính.
- [x] **Hiển thị Mobile (`480×1320`)**: Kiểm tra bằng Microsoft Edge headless — lưới tự động thu về 1 cột ở ngưỡng `<= 768px` và bỏ `translateY(-10px)` của gói `Pro`, không tràn ngang.
- [x] **Trợ năng & Tương tác**: Hỗ trợ `:focus-visible` rõ nét khi điều hướng bàn phím qua từng nút và tôn trọng `@media (prefers-reduced-motion: reduce)`.

## 6. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
