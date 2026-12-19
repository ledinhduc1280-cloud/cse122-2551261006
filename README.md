# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3 tách biệt và JavaScript hiện đại (`index.html`, `css/style.css`, `js/script.js`).

## 2. Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
- **Thư mục:** `ex22/`
  - `ex22/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), thanh tiêu đề gồm nút gạt `role="switch"` (`aria-checked`), 3 thẻ nội dung, dòng trạng thái `aria-live="polite"`, `<noscript>` và `<script src="js/script.js" defer></script>`.
  - `ex22/css/style.css`: Toàn bộ màu sắc khai báo trong `:root` (Sáng: `#ffffff`, `#0f172a`, `#f1f5f9`, `#e2e8f0`, `#2563eb`) và ghi đè trong `body.dark-mode` (Tối: `#0f172a`, `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`); nút gạt `64px × 32px` có chấm tròn trắng trượt mượt bằng `transition`, kèm `@media (prefers-reduced-motion: reduce)` và `@media (max-width: 560px)`.
  - `ex22/js/script.js`: Xử lý bật/tắt class `.dark-mode` trên `<body>`, cập nhật `aria-checked` và dòng trạng thái, lưu lựa chọn vào `localStorage`.
  - `ex22/images/preview.png`: Ảnh chụp giao diện minh họa.
- **Quy ước đặt tên tiếng Anh tương ứng đặc tả:** `body.dark-mode` (`body.toi`), `.theme-header` (`.thanh-dau`), `.theme-switch` (`.cong-gat`), `--color-bg` (`--nen`), `--color-text` (`--chu`), `--color-card` (`--the`), `--color-border` (`--vien`), `--color-accent` (`--nhan`).

![Giao diện Bài 22 — Chuyển đổi giao diện Sáng / Tối](ex22/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, thuộc tính `role="switch"`, `aria-checked`, `defer`.
- **CSS3**: CSS Custom Properties (`:root` và `body.dark-mode`), Flexbox, `transition`, `@media (prefers-reduced-motion: reduce)`, Responsive (`@media (max-width: 560px)`).
- **JavaScript (ES6+)**: `const`, arrow functions, `.reduce()`, `classList.toggle`, `addEventListener`, `localStorage`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex22/` (hoặc mở `ex22/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
