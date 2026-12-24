# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ bài thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** bằng HTML5 ngữ nghĩa, CSS3 và Bootstrap 6 (`ex29/index.html`, `ex29/css/style.css`).

## 2. Bài 29 — Bảng dữ liệu sinh viên & Phân trang
- `ex29/index.html`: Nạp Bootstrap `6.0.0-alpha.2` CSS và `bootstrap.bundle.min.js` (`type="module"`). Bên trong `.container > .card.shadow-sm > .card-body.p-7`:
  1. **Tiêu đề & huy hiệu:** `h4.fw-bold.mb-0` (*"Bảng kết quả học tập"*) và `span.badge.badge-lg.theme-primary` (*"Học kỳ 2 - 2026"*).
  2. **Bảng đáp ứng:** `.table-responsive > table.table.table-striped.table-hover.align-middle`, phần đầu `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và 5 sinh viên kèm huy hiệu `.badge.theme-success` (*"Đạt"*) / `.badge.theme-warning` (*"Thi lại"*).
  3. **Phân trang & ES Module:** `nav > ul.pagination.justify-content-center.mb-0` (`Trước`, `1`, `2`, `3`, `Sau`); đoạn `<script type="module">` cập nhật `.active`, `aria-current="page"` và trạng thái `.disabled` cho nút `Trước` / `Sau`.
- `ex29/css/style.css`: Hỗ trợ `color-scheme: light dark`, biến `:root`, `.table-responsive` cuộn ngang mượt (`white-space: nowrap`), `:focus-visible` và `prefers-reduced-motion`.

## 3. Công nghệ & Chạy thử
- **Công nghệ:** HTML5, Bootstrap `6.0.0-alpha.2` (Tables, Badges, Pagination), CSS3, ES6 Module.
- **Môi trường:** `Node.js >= 18`; chạy `npm run serve` (cổng `3000`) rồi mở `http://localhost:3000/ex29/`. Kiểm tra mã qua `npm run lint` và `npm run format`.

## 4. Kiểm thử
- **Giao diện & cuộn ngang:** Desktop (`1200×640`) căn giữa gọn gàng; khi thu hẹp, `.table-responsive` xuất hiện thanh cuộn ngang (`522 > 430`), `docOverflow=false`.
- **Phân trang JS:** Bấm trang `2`, `3` và `Trước` cập nhật `.active` và `.disabled` chính xác.

## 5. FAQ / Khắc phục sự cố
- **Nút phân trang hoặc ES module không chạy khi mở trực tiếp `file://`?** Chạy qua máy chủ cục bộ `npm run serve` (cổng `3000`) hoặc Live Server.

## 6. Tác giả & Giấy phép
- **Lê Đình Đức** — MSSV: `2551261006` — Lớp `67TTNT01` (Đại học Thủy Lợi).
- Phát hành theo giấy phép **MIT License**.
