# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa và CSS3 tách biệt (`index.html`, `css/style.css`, `images/`).

## 2. Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột
- **Thư mục:** `ex18/`
  - `ex18/index.html`: Cấu trúc HTML5 ngữ nghĩa gồm `<main>`, `<article>`, `<header>` (tiêu đề 2 dòng `<h1>...<span>...</span></h1>`), `<section class="article-columns">` (2 đoạn văn + `<figure>` ảnh `images/Diendien.jpg` có `width`/`height`/`loading="lazy"`), `<aside class="cuisine-box">` danh sách 7 món đặc sản miền Nam, và `<footer>` ở cấp `<body>`.
  - `ex18/css/style.css`: Toàn bộ màu sắc quản lý tập trung qua biến `:root` hỗ trợ đồng bộ cả chế độ sáng và `@media (prefers-color-scheme: dark)` (`#E65100`, `#2E7D32`, `#f4fbf4`); bố cục lưới `grid-template-columns: 2fr 1fr`, chữ cái đầu rơi `.article-text p:first-of-type::first-letter` (`3rem`), danh sách 2 cột `columns: 2` và responsive `@media (max-width: 720px)`.
  - `ex18/images/Diendien.jpg`: Ảnh bông điên điển (*Sesbania javanica*).
  - `ex18/images/preview.png`: Ảnh chụp giao diện minh họa.
- **Quy ước đặt tên lớp CSS (tiếng Anh tương ứng đặc tả):** `.article-columns` (`.cot-bai`), `.article-header` (tiêu đề 2 dòng), `.cuisine-box` (`<aside>`).

![Giao diện Bài 18 — Bông điên điển](ex18/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<section>`, `<figure>`, `<aside>`, `<ul>`, `<footer>`), `<meta name="viewport">`, thuộc tính `aria-label` và `aria-labelledby`.
- **CSS3**: CSS Grid (`2fr 1fr`), Multi-column Layout (`columns: 2`), Pseudo-element (`:first-of-type::first-letter`), biến CSS (`:root`), `@media (prefers-color-scheme: dark)`, Responsive Web Design (`@media (max-width: 720px)`).

## 4. Cách sử dụng & kiểm tra
Clone repository và chạy máy chủ tĩnh bằng script trong `package.json`:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex18/` (hoặc mở `ex18/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn HTML và định dạng mã qua `npm run lint` và `npm run format`. Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
