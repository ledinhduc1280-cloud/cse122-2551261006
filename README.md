# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5, CSS3 và JavaScript tách biệt (`index.html`, `css/style.css`, `js/script.js`).

## 2. Cấu trúc thư mục
- `ex01/` – `ex09/`: Các bài tập thực hành phần HTML & CSS cơ bản.
- `ex10/`: **Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)** (`index.html`, `css/style.css`).
- `ex11/`: **Bài 11 — Thư viện ảnh danh thắng Việt Nam** (`index.html`, `css/style.css`, `images/`).
- `ex12/`: **Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm** (`index.html`, `css/style.css`, `js/script.js`, `images/Nen.gif`).
- `ex13/`: **Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)** (`index.html`, `css/style.css`, `js/script.js`, `images/00.gif`–`09.gif`, `images/haicham.gif`).
- `ex14/`: **Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”**
  - `ex14/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<header>`, `<section>`, `<footer>`) nạp CSS ngoài và `<script src="js/script.js" defer></script>`.
  - `ex14/css/style.css`: Dải tiêu đề `#2E7D32`, lưới CSS Grid 3 cột (`repeat(3, 1fr)`), viền nhấn ảnh `3px solid #2E7D32`, responsive và `prefers-reduced-motion`.
  - `ex14/js/script.js`: Kết xuất 6 thẻ kỳ quan từ mảng đối tượng `WONDERS`.
  - `ex14/images/`: 6 ảnh danh thắng (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).
- `package.json`: Cấu hình script chạy máy chủ tĩnh phục vụ kiểm thử.

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<header>`, `<article>`, `<section>`, `<figure>`, `<figcaption>`, `<form>`, `<footer>`), `<meta name="viewport">`, thuộc tính `aria-*` và `defer`.
- **CSS3**: CSS Grid, Flexbox, biến CSS (`:root`), `@keyframes`, `prefers-color-scheme`, `prefers-reduced-motion`, Responsive Web Design (`@media`).
- **JavaScript (ES6+)**: `Date`, `Intl.DateTimeFormat`, `setInterval`, tạo phần tử DOM từ mảng đối tượng.

## 4. Cách sử dụng
Clone repository, chạy máy chủ tĩnh bằng script `serve` (hoặc mở từng tệp `index.html` bằng **Live Server** trong VS Code):

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Sau đó mở trình duyệt và truy cập:
- `http://localhost:3000/ex13/` để xem Đồng hồ số điện tử thời gian thực.
- `http://localhost:3000/ex14/` để xem Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam.

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
