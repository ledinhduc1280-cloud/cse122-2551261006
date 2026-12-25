# Bài tập thực hành Lập trình Web cơ bản (CSE122)

## 1. Giới thiệu
Repository lưu trữ bài thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)** bằng HTML5 ngữ nghĩa, CSS3 và Bootstrap 6 (`ex30/index.html`, `ex30/css/style.css`).

## 2. Bài 30 — Bảng điều khiển quản trị Admin Dashboard
- `ex30/index.html`: Nạp Bootstrap `6.0.0-alpha.2` CSS và `bootstrap.bundle.min.js` (`type="module"`). Bố cục toàn màn hình `.container-fluid.px-0 > .row.g-0.min-vh-100`:
  - **Sidebar (`aside.sidebar.bg-inverse.fg-white.p-5`):** Tiêu đề `CSE.TLU Admin` và menu dọc (`Tổng quan` `.active.bg-primary`, `Sinh viên`, `Bài tập`, `Báo cáo`).
  - **Nội dung chính (`main.col.p-7`):** Thanh tiêu đề *"Bảng điều khiển học phần Web"* + nút `+ Thêm bài tập`, 4 thẻ KPI (`128` Sinh viên `80%`, `96` Đã nộp `75%`, `32` Chưa nộp `25%`, `7.8` Điểm TB `78%`) với thanh `.progress` cao `6px`, và khối *"Tiến độ theo chương"* (`ul.list-group.list-group-flush` kèm `.badge.theme-*`).
- `ex30/css/style.css`: Đặt `.sidebar { width: 230px; }`, `.progress { --bs-progress-height: 6px; }`, hỗ trợ `color-scheme: light dark`, `:focus-visible`, responsive mobile và `prefers-reduced-motion`.
- `ex30/screenshot.png`: Ảnh chụp giao diện minh họa.

![Giao diện Bài 30 — Bảng điều khiển quản trị Admin Dashboard](ex30/screenshot.png)

## 3. Công nghệ & Chạy thử
- **Công nghệ:** HTML5, Bootstrap `6.0.0-alpha.2` (Sidebar, Grid `md:col-3`, Progress Bar, List Group, Badges), CSS3 Custom Properties (`:root`).
- **Môi trường:** `Node.js >= 18`; chạy `npm run serve` (mặc định **cổng `3000`**) rồi mở `http://localhost:3000/ex30/`. Kiểm tra mã qua `npm run lint` và `npm run format`.

## 4. Kiểm thử
- **Desktop (`1280×720`):** Sidebar cố định `230px`, 4 thẻ KPI xếp ngang 4 cột đều nhau, thanh tiến độ cao `6px`, danh sách 4 chương khớp viền card.
- **Mobile (`480×1150`):** Sidebar tự giãn `100%`, menu bọc ngang gọn gàng, 4 thẻ KPI xếp 1 cột, chữ rõ nét trên cả Light và Dark mode.

## 5. FAQ / Khắc phục sự cố
- **Lỗi CORS khi mở trực tiếp `file://`:** Hãy chạy qua `npm run serve` (cổng `3000`) hoặc Live Server để `<script type="module">` hoạt động.
- **Cổng `3000` đã bị chiếm:** Chạy `npx serve . -l 3001` để đổi sang cổng khác.
- **Giao diện mất style khi tải:** Kiểm tra kết nối mạng tới CDN `cdn.jsdelivr.net` và đường dẫn tương đối `css/style.css`.

## 6. Tác giả & Giấy phép
- **Lê Đình Đức** — MSSV: `2551261006` — Lớp `67TTNT01` (Đại học Thủy Lợi).
- Phát hành theo giấy phép **MIT License**.
