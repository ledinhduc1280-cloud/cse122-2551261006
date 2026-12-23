# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ mã nguồn thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** theo chuẩn HTML5 ngữ nghĩa, CSS3 và Bootstrap 6 (`index.html`, `css/style.css`, `images/`).

## 2. Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion
- **Thư mục:** `ex27/`
  - `ex27/index.html`: Cấu trúc trang *"Danh lam thắng cảnh"* (`h2.text-center.fg-danger`) trên nền `.bg-1`, nạp Bootstrap 6 (`6.0.0-alpha.2`) CSS và `bootstrap.bundle.min.js` dạng **ES module** (`type="module"`). Gồm 3 thành phần chính:
    1. **Lưới 3 thẻ địa danh (`.row.g-7` + `.sm:col-6.lg:col-4`):** Ba thẻ `.card.h-100.shadow-sm` (`Hang Sơn Đoòng`, `Đồng bằng sông Cửu Long`, `Động Phong Nha`), ảnh `loading="lazy"`, tiêu đề `h5.card-title`, mô tả `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` (`data-bs-toggle="dialog"`, `data-bs-target="#md"`, kèm `data-title` / `data-info`).
    2. **Accordion Câu hỏi thường gặp (`div.accordion.theme-primary.mt-7.shadow-sm#ac`):** Dùng 2 thẻ `<details class="accordion-item" name="ac">` (mục *"Kinh nghiệm du lịch"* có `open` mặc định, mục *"Chi phí dự kiến"* mặc định đóng), mỗi mục có `summary.accordion-header` kèm biểu tượng `svg.accordion-icon` và `div.accordion-body`.
    3. **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** Gồm `.dialog-header` (`h5.dialog-title#mdTitle`, `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` (nút *"Đóng"* `data-bs-dismiss="dialog"`), cập nhật động qua sự kiện `show.bs.dialog` (`event.relatedTarget`) trong `<script type="module">`.
  - `ex27/css/style.css`: Khai báo `color-scheme: light dark;`, biến màu `:root` (hỗ trợ cả Light & Dark mode), `.card-img-top` (`height: 175px; object-fit: cover`), `flex-wrap`, hiệu ứng hover, `:focus-visible`, responsive `@media (max-width: 768px)` / `576px` và `@media (prefers-reduced-motion: reduce)`.
  - `ex27/images/`: `2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`.
  - `docs/ex27-preview.png`: Ảnh chụp giao diện minh họa đặt tách riêng khỏi `ex27/images/`.

![Giao diện Bài 27 — Danh lam thắng cảnh với Card, Dialog & Accordion](docs/ex27-preview.png)

## 3. Công nghệ sử dụng
- **HTML5**: Thẻ ngữ nghĩa (`<main>`, `<section>`, `<article>`, `<details>`, `<summary>`, `<dialog>`, `<footer>`), `<meta name="description">`, `<meta name="theme-color">` (Light/Dark), Open Graph, SVG favicon, `<noscript>`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: ES module bundle, lưới `.sm:col-6.lg:col-4`, `.row.g-7`, `.card`, `.accordion` trên `<details>`, `.dialog` trên `<dialog>`, `.btn-solid.theme-danger` / `.theme-secondary`.
- **CSS3**: `:root` với `color-scheme: light dark`, `object-fit: cover`, `flex-wrap`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)`.
- **JavaScript (ES6+ Module)**: Lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget.dataset` và gán nội dung an toàn bằng `textContent`.

## 4. Yêu cầu môi trường & Cách sử dụng
- **Yêu cầu môi trường:** `Node.js >= 18` (để chạy `npx serve`, `lint`, `format`).
- **Chạy dự án:** Lệnh `npm run serve` khởi chạy máy chủ tĩnh mặc định ở **cổng `3000`**:

```bash
git clone https://github.com/ledinhduc1280-cloud/cse122-2551261006.git
cd cse122-2551261006
npm run serve
```

Mở trình duyệt tại `http://localhost:3000/ex27/` (hoặc mở `ex27/index.html` bằng **Live Server**). Có thể kiểm tra mã nguồn và định dạng qua `npm run lint` và `npm run format` (đồng bộ với `.editorconfig` và `.prettierrc`). Các bài tập khác được tổ chức ở từng thư mục độc lập trong cùng repository.

## 5. Kiểm thử
- [x] **Desktop (`1280×860`):** 3 thẻ xếp đều trên 1 hàng (`lg:col-4`), ảnh cao `175px` (`object-fit: cover`), 3 nút `Chi tiết` nằm thẳng hàng dưới đáy, khối Accordion và footer căn thẳng mép lưới.
- [x] **Tablet (`768×1080`) & Mobile (`480×1520`):** Thu gọn từ 2 cột (`sm:col-6`) xuống 1 cột ở màn hình nhỏ, không tràn ngang (`scrollWidth = 1254 <= innerWidth = 1254`).
- [x] **Tương tác Dialog & Accordion:** Kiểm thử trên Microsoft Edge headless xác nhận bấm nút `Chi tiết` kích hoạt sự kiện `show.bs.dialog`, mở `<dialog id="md">` và hiển thị đúng `data-title` / `data-info`; bấm tiêu đề thứ hai trong `#ac` tự động đóng mục đầu nhờ thuộc tính `name="ac"`.

## 6. Khắc phục sự cố (Troubleshooting / FAQ)
- **Vì sao mở trực tiếp file qua `file://` đôi khi `type="module"` bị trình duyệt chặn CORS?** Cần chạy qua máy chủ tĩnh cục bộ (`npm run serve` ở cổng `3000` hoặc VS Code **Live Server**) để `<script type="module">` tải đúng chuẩn.
- **Vì sao Accordion không đóng mục cũ trên trình duyệt cũ?** Thuộc tính `<details name="ac">` là chuẩn HTML hiện đại; hãy cập nhật Chrome/Edge/Firefox phiên bản mới để hỗ trợ đầy đủ cả `<details name>` và `<dialog>`.
- **Lỗi khi chạy `npm run serve` / `lint`:** Kiểm tra đã cài `Node.js >= 18` và chạy lệnh tại thư mục gốc `cse122-2551261006`.

## 7. Thông tin tác giả
- **Họ và tên**: Lê Đình Đức
- **Mã sinh viên**: 2551261006
- **Lớp**: 67TTNT01 - Trường Đại học Thủy Lợi

## 8. Giấy phép
Mã nguồn phục vụ học tập môn CSE122, phát hành theo giấy phép **MIT License**.
