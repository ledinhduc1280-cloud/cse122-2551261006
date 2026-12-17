# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5, CSS3 và JavaScript tách biệt (`index.html`, `css/style.css`, `js/script.js`).

## 2. Bài 17 — Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
- **Thư mục:** `ex17/`
  - `ex17/index.html`: Biểu mẫu `Đăng ký tài khoản` gồm 4 trường (`Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu`) với `novalidate`, `autocomplete`, `aria-describedby` và `<script src="js/script.js" defer></script>`.
  - `ex17/css/style.css`: Nền trang `#fff7ed`, thẻ `#FFFFFF` viền `#fed7aa`, trạng thái lỗi `.is-invalid` (`#dc2626` / `#fef2f2`), trạng thái hợp lệ `.is-valid` (`#16a34a`), nút `#c2410c`, biến CSS (`:root`), `prefers-color-scheme`, `prefers-reduced-motion` và responsive `@media (max-width: 520px)`.
  - `ex17/js/script.js`: Kiểm tra dữ liệu real-time (`input`) và khi `submit` bằng biểu thức chính quy email, đối chiếu mật khẩu, hàm mũi tên và `.map()` / `.find()`.
  - `ex17/images/preview.png`: Ảnh chụp giao diện minh họa.
- **Quy ước đặt tên lớp CSS (tiếng Anh tương ứng đặc tả):** `.register-form` (`.the-dk`), `.is-invalid` (`.loi`), `.is-valid` (`.ok`), `.field-feedback` (`.tb`).

![Giao diện Bài 17 — Form Validation](ex17/images/preview.png)

## 3. Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)
- **Thư mục:** `ex16/`
  - `ex16/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<article>`, `<header>`, `<form>`, `<ul>`, `<footer>`) chứa sẵn 3 công việc mẫu ngay trong HTML gốc, nạp `<script src="js/script.js" defer></script>`.
  - `ex16/css/style.css`: Biến CSS (`:root`), tông tím `#6d28d9`, viền đứt `#ede9fe`, nút xoá `#fde2e2` / `#b91c1c`, trạng thái `.done`, `:focus-visible`, `prefers-color-scheme`, `prefers-reduced-motion` và responsive `@media (max-width: 520px)`.
  - `ex16/js/script.js`: Quản lý danh sách công việc bằng arrow functions, `.map()`, `.filter()`, `.reduce()`, `replaceChildren()`, hỗ trợ thêm/bật tắt/xoá và lưu trạng thái vào `localStorage`.
  - `ex16/images/preview.png`: Ảnh chụp giao diện minh họa.
- **Quy ước đặt tên lớp CSS (tiếng Anh tương ứng đặc tả):** `.todo-app` (`.ung-dung`), `.todo-form` (`.thanh-nhap`), `.todo-check` (`.o-kiem`), `.todo-title` (`.ten-viec`), `.delete-btn` (`.nut-xoa`), `.todo-stats` (`.chan-trang`).

![Giao diện Bài 16 — To-do List](ex16/images/preview.png)

## 4. Các bài tập khác trong repository
- `ex01/` – `ex09/`: Các bài tập HTML & CSS cơ bản.
- `ex10/`: Trang Biểu mẫu liên hệ khách hàng (`index.html`, `css/style.css`).
- `ex11/`: Thư viện ảnh danh thắng Việt Nam (`index.html`, `css/style.css`, `images/`).
- `ex12/`: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`index.html`, `css/style.css`, `js/script.js`, `images/Nen.gif`).
- `ex13/`: Đồng hồ số điện tử thời gian thực (`index.html`, `css/style.css`, `js/script.js`, `images/`).
- `ex14/`: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” (`index.html`, `css/style.css`, `js/script.js`, `images/`).
- `ex15/`: Máy tính bỏ túi đơn giản (`index.html`, `css/style.css`, `js/script.js`, hỗ trợ bàn phím `0–9`, `+ - * / % ( )`, `Enter`, `Backspace`, `Escape`).
- `ex25/`: Trang du lịch với Navbar & Grid dùng Bootstrap `6.0.0-alpha.2` (`index.html`, `css/style.css`, `images/`).

## 5. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<header>`, `<article>`, `<section>`, `<form>`, `<ul>`, `<footer>`), `<meta name="viewport">`, thuộc tính `aria-*` và `defer`.
- **CSS3 & Bootstrap 6**: CSS Grid, Flexbox, biến CSS (`:root`), `prefers-color-scheme`, `prefers-reduced-motion`, Bootstrap `6.0.0-alpha.2`, Responsive Web Design (`@media`).
- **JavaScript (ES6+)**: Arrow functions, `.map()`, `.filter()`, `.reduce()`, `.find()`, RegExp validation, `replaceChildren()`, `localStorage`, `Date`, `Intl.DateTimeFormat`, `setInterval`.

## 6. Cách sử dụng & kiểm tra
Clone repository và chạy máy chủ tĩnh bằng script trong `package.json`:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex17/` hoặc `http://localhost:3000/ex16/` (có thể mở trực tiếp bằng **Live Server**). Kiểm tra chuẩn mã nguồn qua `npm run lint` và `npm run format`.

## 7. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
