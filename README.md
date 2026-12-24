# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ bài thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** bằng HTML5 ngữ nghĩa, CSS3 và Bootstrap 6 (`ex28/index.html`, `ex28/css/style.css`, `ex28/images/`).

## 2. Bài 28 — Trình chiếu ảnh Carousel & Tabs
- `ex28/index.html`: Nạp Bootstrap `6.0.0-alpha.2` CSS và `bootstrap.bundle.min.js` (`type="module"`). Gồm tiêu đề `h1.text-center.fg-primary.fw-bold` *"Khám phá điểm đến"*, trình chiếu `#trinh.carousel.carousel-overlay.slide` (`data-bs-autoplay="true"`) với 3 slide chú thích phủ đáy, cụm điều khiển `.carousel-overlay-controls` (Prev, 3 indicators, Next), thanh `ul.nav.nav-pills` căn giữa chuyển 3 tab (`Giới thiệu`, `Lịch trình`, `Chi phí`) và hộp `.tab-content`.
- `ex28/css/style.css`: Giới hạn `.container` ở `max-width: 900px`, chiều cao `.carousel-item img` cố định `360px` (`object-fit: cover`), hỗ trợ `color-scheme: light dark`, `:focus-visible`, responsive và `prefers-reduced-motion`.
- `ex28/images/`: `1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg`.

## 3. Công nghệ & Yêu cầu chạy thử
- **Công nghệ:** HTML5, Bootstrap `6.0.0-alpha.2` (CSS scroll-snap Carousel, Nav Pills/Tabs), CSS3 Custom Properties (`:root`).
- **Môi trường:** `Node.js >= 18`; chạy `npm run serve` (mặc định **cổng `3000`**) rồi mở `http://localhost:3000/ex28/`. Kiểm tra mã qua `npm run lint` và `npm run format`.

## 4. Kiểm thử
- **Desktop (`1280×760`) & Mobile (`480×860`):** Kiểm tra bằng Edge headless — ảnh cao `360px` sắc nét, chú thích không che nút `<` / `>`, không tràn ngang (`mobileOverflow=false`).
- **Chuyển Tab:** Bấm `Lịch trình` (`#t2`) và `Chi phí` (`#t3`) chuyển trạng thái `.active` chính xác.

## 5. FAQ / Khắc phục sự cố
- **Module JS không chạy khi mở trực tiếp `file://`?** Chạy qua máy chủ cục bộ `npm run serve` (cổng `3000`) hoặc Live Server.

## 6. Tác giả & Giấy phép
- **Lê Đình Đức** — MSSV: `2551261006` — Lớp `67TTNT01` (Đại học Thủy Lợi).
- Phát hành theo giấy phép **MIT License**.
