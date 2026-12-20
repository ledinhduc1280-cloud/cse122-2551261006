# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa và CSS3 hiện đại (`index.html`, `css/style.css`, `images/`).

## 2. Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom
- **Thư mục:** `ex23/`
  - `ex23/index.html`: Cấu trúc HTML5 ngữ nghĩa (`<header>`, `<main>`, `<section class="gallery-grid">`, `<figure class="o-anh" tabindex="0">`, `<figcaption class="lop-phu">`, `<footer>`), đủ `<meta name="viewport">`, `<meta name="description">`, `alt` mô tả ảnh và thuộc tính kích thước (`width="320" height="180"`).
  - `ex23/css/style.css`: Khai báo `color-scheme: light dark;` và toàn bộ màu sắc/bóng đổ qua biến CSS trong `:root` (kèm `@media (prefers-color-scheme: dark)`), lưới 3 cột CSS Grid (`repeat(3, 1fr)`), khung ảnh bo tròn `12px` kết hợp `overflow: hidden` và `object-fit: cover` (`180px`), hiệu ứng `.o-anh:hover img` / `.o-anh:focus-within img` phóng to `scale(1.12)` với `transition: transform 0.35s ease`, lớp phủ gradient đáy `.lop-phu`, hỗ trợ bàn phím (`:focus-visible`) và `@media (prefers-reduced-motion: reduce)`.
  - `ex23/images/`: 6 ảnh danh thắng Việt Nam (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`) và ảnh chụp giao diện `preview.png`.
- **Ánh xạ selector theo đề bài:** Dùng trực tiếp `.o-anh` (thẻ `<figure>`) và `.lop-phu` (`<figcaption>`) theo trọng tâm kỹ thuật của đề Bài 23; các thư mục và tên file đều giữ chuẩn chữ thường tiếng Anh (`ex23/index.html`, `ex23/css/style.css`, `ex23/images/`).

![Giao diện Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](ex23/images/preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>`, `<footer>`), `<meta name="viewport">`, `<meta name="description">`, `tabindex="0"`, `decoding="async"`.
- **CSS3**: CSS Custom Properties (`:root` + `color-scheme: light dark`), CSS Grid (`repeat(3, 1fr)`), `object-fit: cover`, `overflow: hidden`, `transform: scale(1.12)`, `linear-gradient()`, `@media (prefers-reduced-motion: reduce)`, Responsive (`<= 860px` chuyển 2 cột, `<= 560px` chuyển 1 cột).

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex23/` (hoặc mở `ex23/index.html` bằng **Live Server**). Có thể kiểm tra chuẩn mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác trong môn học được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Kiểm thử
- [x] **Hiển thị Desktop (`1060×720`)**: Kiểm tra bằng Microsoft Edge headless — lưới hiển thị đúng 3 cột × 2 hàng, chiều cao ảnh đồng đều `180px`, bo góc `12px`, chữ chú thích trắng trên dải mờ đáy rõ nét, phần `<footer>` căn thẳng hàng với mép lưới chính.
- [x] **Hiển thị Mobile (`480×1450`)**: Kiểm tra bằng Microsoft Edge headless — lưới tự động thu gọn về 1 cột ở ngưỡng `<= 560px`, không tràn ngang, ảnh và lớp phủ giữ đúng tỷ lệ.
- [x] **Tương tác & Trợ năng**: Hover chuột hoặc điều hướng bàn phím (`Tab` vào `<figure class="o-anh" tabindex="0">`) kích hoạt phóng to `scale(1.12)` mượt trong khung `overflow: hidden`, tôn trọng `@media (prefers-reduced-motion: reduce)`.

## 6. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi
