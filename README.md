# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn các bài tập thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5, CSS3 và JavaScript tách biệt (`index.html`, `css/style.css`, `js/script.js`).

## 2. Cấu trúc thư mục
- `ex01/` – `ex09/`: Các bài tập thực hành phần HTML & CSS cơ bản.
- `ex10/`: **Bài 10 — Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)**
  - `ex10/index.html`, `ex10/css/style.css`
- `ex11/`: **Bài 11 — Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`)**
  - `ex11/index.html`, `ex11/css/style.css`, `ex11/images/`
- `ex12/`: **Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm**
  - `ex12/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<main>`, `<section>`, `<form>`, `<footer>`) kèm thuộc tính `aria-*` hỗ trợ tiếp cận.
  - `ex12/css/style.css`: Biến CSS (`:root`), chế độ tối (`prefers-color-scheme: dark`), nền lặp `images/Nen.gif` và responsive (`@media`).
  - `ex12/js/script.js`: Xử lý `new Date()`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, lời chào theo giờ thực tế và kiểm tra ngày hợp lệ khi submit form (`event.preventDefault()`).
  - `ex12/images/Nen.gif`: Ảnh nền lặp cho trang.
- `docs/`: Ảnh chụp minh họa giao diện.

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<header>`, `<article>`, `<section>`, `<figure>`, `<figcaption>`, `<form>`, `<footer>`), `<meta name="viewport">`.
- **CSS3**: CSS Grid, Flexbox, biến CSS (`:root`), `prefers-color-scheme`, Responsive Web Design (`@media`).
- **JavaScript (ES6+)**: `Date`, `Intl.DateTimeFormat`, DOM manipulation & form validation.

## 4. Cách chạy dự án
Clone repository và chạy thử bằng `npx serve` hoặc mở trực tiếp với tiện ích **Live Server** trong Visual Studio Code:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npx serve ex12
```

## 5. Hình ảnh minh họa (Bài 12)
![Giao diện ứng dụng In lịch tờ Bài 12](docs/ex12-preview.png)

## 6. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
