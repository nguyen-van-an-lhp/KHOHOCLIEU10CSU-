# Hướng Dẫn Sử Dụng & Thông Tin Đăng Nhập Hệ Thống 10CSU

Tài liệu này cung cấp thông tin chi tiết về các vai trò trong hệ thống và hướng dẫn vận hành sau khi deploy.

---

## 1. Vai trò Người Dùng (Roles)

Hệ thống được thiết kế với 2 vai trò chính:

### A. Sinh viên (Visitor / Guest)
*   **Quyền hạn:**
    *   Truy cập Public Landing Page.
    *   Xem Bảng tin, Lịch trình, Tài liệu mới.
    *   Tìm kiếm tài liệu theo từ khóa, môn học.
    *   Xem chi tiết và Tải xuống (Download) tài liệu mà **không cần đăng nhập**.
*   **Cách truy cập:** Vào trang chủ (`/`).

### B. Quản trị viên (Admin / Ban Cán Sự / GVCN)
*   **Quyền hạn:**
    *   Truy cập Dashboard quản trị.
    *   Xem thống kê (Lượt tải, số lượng tài liệu).
    *   **Quản lý Tài liệu:** Thêm mới (Upload file), Chỉnh sửa, Ẩn/Hiện, Xóa.
    *   **Quản lý Thông báo (Coming soon):** Đăng thông báo lên Bảng tin & Lịch trình.
*   **Cách truy cập:** Vào `/admin/login`.

---

## 2. Thông tin Tài khoản (Sau khi Deploy)

Vì hệ thống sử dụng Supabase Auth, bạn cần tạo user đầu tiên trong Supabase Dashboard.

### Tài khoản Admin Mặc định (Khuyên dùng để setup):
*   **Email:** `admin@10csu.edu`
*   **Password:** (Bạn tự đặt khi tạo trong Supabase, ví dụ: `Admin123!@#`)

### Cách tạo tài khoản Admin:
1.  Truy cập **Supabase Dashboard** > Project của bạn.
2.  Vào mục **Authentication** > **Users**.
3.  Chọn **Add User** > **Create New User**.
4.  Nhập Email & Password.
5.  Chọn "Auto Confirm User" (để không cần xác thực email).

---

## 3. Quy trình Vận hành (SOP)

### A. Đăng tải Tài liệu Mới (Dành cho Admin)
1.  Đăng nhập vào `/admin`.
2.  Chọn **"Kho tài liệu"** > **"Thêm mới"**.
3.  **Tiêu đề:** Đặt tên rõ ràng (VD: `[Toán] Đề cương ôn tập HK1`).
4.  **Slug:** Hệ thống tự động tạo, nhưng bạn có thể sửa cho ngắn gọn (VD: `de-cuong-toan-hk1`).
5.  **Phân loại:** Chọn đúng Môn học và Loại (Lý thuyết/Bài tập) để hiển thị đúng trên Trang chủ.
6.  **Tags:** Nhập các từ khóa như `ICU`, `Review`, `Mindmap` để sinh viên dễ tìm.
7.  **Upload File:** Kéo thả file PDF/Word (Max 50MB).
8.  Nhấn **Lưu tài liệu**.

### B. Cập nhật Bảng tin & Lịch trình (Tạm thời qua Database)
Hiện tại tính năng CMS cho Bảng tin đang phát triển. Để thay đổi nội dung trang chủ:
1.  Vào Supabase > **Table Editor** > bảng `announcements`.
2.  Thêm dòng mới với `type`:
    *   `notice`: Hiện ở cột Bảng tin.
    *   `schedule`: Hiện ở cột Lịch trình (kèm thời gian).
    *   `exam`: Hiện ở cột Lịch trình (màu đỏ).

---

## 4. Hỗ trợ Kỹ thuật

*   **Lỗi không upload được file:** Kiểm tra dung lượng file (<50MB) và kết nối mạng.
*   **Lỗi đăng nhập:** Kiểm tra lại Email/Pass trong Supabase Auth.
*   **Liên hệ Dev:** `tech-lead@10csu.edu`
