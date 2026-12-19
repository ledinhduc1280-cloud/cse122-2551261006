# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3 tách biệt và JavaScript hiện đại (`index.html`, `css/style.css`, `js/main.js`, `images/`).

## 2. Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
- **Thư mục:** `ex20/`
  - `ex20/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`), bộ lọc SVG `<filter id="song">` (`feTurbulence` + `feDisplacementMap`), 13 nút hiệu ứng (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) và `<script defer src="js/main.js"></script>`.
  - `ex20/css/style.css`: Khung trưng bày `#1c2226` bo góc `12px`, dòng chữ ánh kim *“Special For You”* bằng `background-clip: text` + `linear-gradient`, nút đang chọn `#0d6efd`, toàn bộ màu khai báo trong `:root`, `transition` mượt kèm `@media (prefers-reduced-motion: reduce)`.
  - `ex20/js/main.js`: Xử lý chuyển đổi 13 hiệu ứng bằng event delegation trên `#filter-bar`, cập nhật `aria-pressed` và vùng thông báo `aria-live="polite"`.
  - `ex20/images/hoahong.gif` & `ex20/images/preview.png`: Ảnh minh họa hoa hồng và ảnh chụp giao diện kết quả.
- **Quy ước đặt tên lớp CSS (tiếng Anh tương ứng đặc tả):** `.showcase-frame` (`.khung-anh`), `.filter-bar` (`.thanh-nut`).

![Giao diện Bài 20 — Phòng thí nghiệm hiệu ứng ảnh](ex20/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<header>`, `<article>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, SVG `<filter>`, `defer`.
- **CSS3**: `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `url(#song)`), `transform` (`scaleX(-1)`, `scaleY(-1)`), `mask-image`, `background-clip: text`, biến CSS (`:root`), `prefers-reduced-motion`, Responsive (`@media`).
- **JavaScript (ES6+)**: `const`, arrow functions, `Array.from()`, `.map()`, `.filter()`, `.find()`, event delegation với `addEventListener`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex20/` (hoặc mở `ex20/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
