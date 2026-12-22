# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3/Bootstrap 6 và JavaScript ES6+ (`index.html`, `css/style.css`, `js/script.js`).

## 2. Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap 6
- **Thư mục:** `ex26/`
  - `ex26/index.html`: Thẻ `<body class="bg-1 py-7">` chứa `<main class="container">` và thẻ biểu mẫu `.card.club-card.shadow-sm.mx-auto`. Tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` hiển thị *"Đăng ký Câu lạc bộ Lập trình Web"*. Biểu mẫu `<form id="frmClb" class="row g-5" data-bs-validate>` bố trí 6 hàng dùng `.md:col-6`, `.col-12`, `.form-field`, `<select class="form-control">`, radio `.radio` nằm ngang trong `.d-flex.flex-wrap.gap-7`, checkbox `.check`, nút `.btn-solid.theme-secondary` / `.btn-solid.theme-success` và hộp kết quả `#ketQua.alert.theme-success.d-none`. Đã bổ sung `theme-color`, SVG favicon, Open Graph metadata và `<noscript>`.
  - `ex26/css/style.css`: Khai báo `.club-card` (`max-width: 720px`), biến `:root`, căn lề `.club-footer`, `:focus-visible`, hiệu ứng `.btn-solid:active`, `@media (max-width: 768px)` / `576px` và `@media (prefers-reduced-motion: reduce)`.
  - `ex26/js/script.js`: Lắng nghe sự kiện `submit` (`preventDefault()`, chuẩn hóa khoảng trắng đầu/cuối, kiểm tra `checkValidity()` + `reportValidity()`), hiển thị thông báo vào `#ketQua` theo mẫu `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...` bằng `textContent` và ẩn lại hộp kết quả khi bấm **Nhập lại** (`reset`).
  - `docs/ex26-preview.png`: Ảnh chụp giao diện minh họa tách riêng khỏi thư mục bài làm `ex26/`.

![Giao diện Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap 6](docs/ex26-preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<form>`, `<footer>`), `<meta name="description">`, `<meta name="theme-color">`, Open Graph, `data-bs-validate`, `aria-live="polite"`, `<noscript>`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: Nạp CSS từ CDN và nạp `bootstrap.bundle.min.js` dạng **ES module** (`type="module"`); dùng lớp lưới v6 (`.md:col-6`, `.g-5`, `.p-7`, `.gap-7`), `.form-field`, `<select class="form-control">`, `.radio`, `.check`, `.btn-solid.theme-success`.
- **CSS3**: CSS Custom Properties (`:root`), `:focus-visible`, `@media (max-width: 768px)`, `@media (prefers-reduced-motion: reduce)`.
- **JavaScript (ES6+)**: `"use strict"`, `const`, arrow functions, `checkValidity()`, `reportValidity()`, `textContent`, `addEventListener`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex26/` (hoặc mở `ex26/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Kiểm thử
- [x] **Hiển thị Desktop (`1280×860`)**: Kiểm tra bằng Microsoft Edge headless — card rộng tối đa `720px` căn giữa, header xanh lá, lưới 2 cột `.md:col-6` ở 2 hàng đầu, 3 radio xếp ngang, checkbox và 2 nút căn phải nằm gọn, footer thẳng mép dưới card.
- [x] **Hiển thị Mobile (`480×1180`)**: Kiểm tra bằng Microsoft Edge headless — lưới tự động chuyển 1 cột dưới `768px`, `scrollWidth (481) <= innerWidth (496)` không tràn ngang.
- [x] **Kiểm thử JavaScript (`frmClb` & `ketQua`)**: Xác nhận khi bỏ trống trường bắt buộc hộp `#ketQua` giữ nguyên `d-none`; khi nhập hợp lệ và gửi, `#ketQua` bỏ `d-none` và hiển thị đúng chuỗi `Đăng ký thành công: Lê Đình Đức (2551261006 - 64CNTT1) | Kỹ năng: Bootstrap 6`; khi bấm **Nhập lại** (`reset`), `#ketQua` ẩn trở lại.

## 6. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi

## 7. Giấy phép
Mã nguồn phục vụ học tập môn CSE122, phát hành theo giấy phép **MIT License**.
