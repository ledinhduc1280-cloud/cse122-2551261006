# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5, CSS3 và JavaScript tách biệt (`index.html`, `css/style.css`, `js/script.js`).

## 2. Cấu trúc thư mục
- `ex01/` – `ex09/`: Các bài tập thực hành phần HTML & CSS cơ bản.
- `ex10/`: **Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)** (`index.html`, `css/style.css`).
- `ex11/`: **Bài 11 — Thư viện ảnh danh thắng Việt Nam** (`index.html`, `css/style.css`, `images/`).
- `ex12/`: **Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm** (`index.html`, `css/style.css`, `js/script.js`, `images/Nen.gif`).
- `ex13/`: **Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)** (`index.html`, `css/style.css`, `js/script.js`, `images/00.gif`–`09.gif`, `images/haicham.gif`).
- `ex14/`: **Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”** (`index.html`, `css/style.css`, `js/script.js`, `images/`).
- `ex15/`: **Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Calculator)**
  - `ex15/index.html`: Đầy đủ 20 nút bấm và màn hình 2 dòng ngay trong HTML gốc, tách biệt `<header>`, `<main>`, `<footer>` ở cấp `<body>`, nạp `<script src="js/script.js" defer></script>`.
  - `ex15/css/style.css`: Bàn phím lưới `4 × 5` (`grid-template-columns: repeat(4, 1fr)`), nút `0` chiếm 2 cột (`grid-column: span 2`), biến CSS (`:root`), `prefers-color-scheme`, `prefers-reduced-motion`, `:focus-visible` và responsive.
  - `ex15/js/script.js`: Bộ phân tích & tính biểu thức toán học an toàn (không dùng `eval`), hỗ trợ `+`, `−`, `×`, `÷`, `%`, `( )` và bàn phím vật lý.
- `ex25/`: **Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)** (`index.html`, `css/style.css`, `images/`).
- `package.json`: Cấu hình script chạy máy chủ tĩnh phục vụ kiểm thử.

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<header>`, `<article>`, `<section>`, `<figure>`, `<figcaption>`, `<form>`, `<dialog>`, `<footer>`), `<meta name="viewport">`, thuộc tính `aria-*` và `defer`.
- **CSS3 & Bootstrap 6**: Bootstrap `6.0.0-alpha.2` (Navbar Drawer, Grid `md:col-4`, Card utilities), CSS Grid, Flexbox, biến CSS (`:root`), `@keyframes`, `prefers-color-scheme`, `prefers-reduced-motion`, Responsive Web Design (`@media`).
- **JavaScript (ES6+)**: `Date`, `Intl.DateTimeFormat`, `setInterval`, phân tích biểu thức toán học an toàn, tạo phần tử DOM và xử lý sự kiện bàn phím.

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
- `http://localhost:3000/ex15/` để xem Ứng dụng Máy tính bỏ túi đơn giản.
- `http://localhost:3000/ex25/` để xem Trang du lịch với Navbar & Grid (Bootstrap 6).

## 5. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
