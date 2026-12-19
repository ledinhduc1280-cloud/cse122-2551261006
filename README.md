# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3 tách biệt và JavaScript hiện đại (`index.html`, `css/style.css`, `js/main.js`, `images/`).

## 2. Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas
- **Thư mục:** `ex21/`
  - `ex21/index.html`: Cấu trúc 5 landmark HTML5 chuẩn (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), đầy đủ `<meta name="description">`, `<figure>`/`<figcaption>` cho 2 khung quảng cáo và `<script defer src="js/main.js"></script>`.
  - `ex21/css/style.css`: Chia 4 vùng bằng `grid-template-areas: "banner banner banner" "menu main qc"` thay thế `<frameset>`; banner `#C62828` kết hợp `images/Nen_banner.jpg` + `images/LogoTT.gif`, menu trái `200px` chuyển sắc `#C62828 → #8E0000`, toàn bộ màu khai báo qua biến `:root` kèm `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)` và `@media (max-width: 768px)` gộp về 1 cột trên di động.
  - `ex21/js/main.js`: Chuyển đổi nội dung 4 chủ đề tương tác khi bấm mục trong thanh điều hướng bằng event delegation và `Array.prototype.reduce`.
  - `ex21/images/`: `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif` và `preview.png`.
- **Quy ước đặt tên lớp CSS (tiếng Anh tương ứng đặc tả):** `.portal-banner` (`grid-area: banner`), `.portal-menu` (`grid-area: menu`), `.portal-main` (`grid-area: main`), `.portal-ads` (`grid-area: qc`).

![Giao diện Bài 21 — Cổng thông tin 4 vùng CSS Grid Areas](ex21/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, `defer`.
- **CSS3**: CSS Grid (`grid-template-areas`), Flexbox, `linear-gradient`, biến CSS (`:root`), `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`, Responsive (`@media (max-width: 768px)`).
- **JavaScript (ES6+)**: `const`, arrow functions, `Array.from()`, `.reduce()`, event delegation với `addEventListener`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex21/` (hoặc mở `ex21/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
