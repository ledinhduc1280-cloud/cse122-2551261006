# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3 tách biệt và JavaScript hiện đại (`index.html`, `css/style.css`, `js/main.js`, `images/`).

## 2. Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ”
- **Thư mục:** `ex19/`
  - `ex19/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<article>`, `<figure>`, `<figcaption>`, `<section>`, `<header>`, `<footer>` ở cấp `<body>`), bổ sung `<meta name="description">` và `<script defer src="js/main.js"></script>`.
  - `ex19/css/style.css`: Bố cục lưới 2 cột `300px 1fr`, tiêu đề `#C9A227` có bóng đổ kép (`text-shadow`), khung viền nét đứt `2px dashed #E07B00`, từ khóa địa danh `#dc2626`, giữ nguyên mã màu đặc tả qua biến `:root` và hỗ trợ responsive `@media (max-width: 720px)`.
  - `ex19/js/main.js`: Tương tác hiển thị thông tin tóm tắt khi bấm vào từ khóa địa danh (`Phan Thiết`, `Hòn Rơm`) bằng `const`, arrow functions và `addEventListener`.
  - `ex19/images/muine.jpg`: Ảnh đồi cát Mũi Né giữ nguyên tỉ lệ tự nhiên (`height: auto`).
  - `ex19/images/preview.png`: Ảnh chụp giao diện minh họa.
- **Tệp cấu hình chung ở thư mục gốc:** `.editorconfig`, `.prettierrc`, `package.json`.

![Giao diện Bài 19 — Mũi Né](ex19/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<article>`, `<figure>`, `<figcaption>`, `<section>`, `<header>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, `defer`.
- **CSS3**: CSS Grid (`300px 1fr`), `text-shadow`, `box-shadow`, `border: 2px dashed`, biến CSS (`:root`), `@media (prefers-color-scheme: dark)`, Responsive Web Design (`@media (max-width: 720px)`).
- **JavaScript (ES6+)**: `const`, arrow functions, `addEventListener`, `Array.from()`, `forEach`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex19/` (hoặc mở `ex19/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
