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
  - `ex12/index.html`, `ex12/css/style.css`, `ex12/js/script.js`, `ex12/images/Nen.gif`
- `ex13/`: **Bài 13 — Đồng hồ số điện tử thời gian thực (`setInterval`)**
  - `ex13/index.html`: Khung đồng hồ 8 ảnh (`hh:mm:ss`), lời chào theo buổi và `<footer>` thông tin tác giả.
  - `ex13/css/style.css`: Nền đồng hồ `#000000`, hiệu ứng nhấp nháy hai chấm (`@keyframes`), biến CSS (`:root`), chế độ tối và responsive.
  - `ex13/js/script.js`: Tách hàng chục (`Math.floor(n / 10)`), hàng đơn vị (`n % 10`), cập nhật mỗi giây bằng `setInterval`.
  - `ex13/images/`: Bộ 10 ảnh chữ số LED (`00.gif`–`09.gif`) và `haicham.gif`.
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
npx serve ex13
```

## 5. Hình ảnh minh họa (Bài 12 & Bài 13)
![Giao diện ứng dụng In lịch tờ Bài 12](docs/ex12-preview.png)

![Giao diện Đồng hồ số điện tử Bài 13](docs/ex13-preview.png)

## 6. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
