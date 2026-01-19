# 10CSU Materials Repository

Một hệ thống Kho tài liệu tập trung dành cho sinh viên, hỗ trợ tìm kiếm, lọc, xem chi tiết và tải xuống tài liệu học tập. Hệ thống bao gồm giao diện Public cho sinh viên và Dashboard Admin để quản lý nội dung.

## 🚀 Tính năng

*   **Public (Sinh viên)**:
    *   Xem danh sách tài liệu dạng lưới (Grid) hoặc danh sách.
    *   Tìm kiếm theo từ khóa (Full-text search).
    *   Lọc theo Môn học (Chips) và Loại (Lý thuyết/Bài tập).
    *   Xem chi tiết tài liệu & Tags.
    *   Tải xuống tài liệu (Tự động đếm lượt tải).
    *   Responsive 100% (Mobile/Tablet/Desktop).
*   **Admin (Quản trị viên)**:
    *   Đăng nhập bảo mật (Supabase Auth).
    *   Dashboard thống kê (cơ bản).
    *   CRUD Tài liệu (Thêm, Sửa, Xóa, Ẩn/Hiện).
    *   Upload file trực tiếp lên Storage (Hỗ trợ file lớn >50MB).

## 🛠 Tech Stack

*   **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS.
*   **Backend**: Supabase (PostgreSQL, Auth, Storage, Edge API).
*   **Icons**: Lucide React.
*   **Deployment**: Vercel.

---

## 💻 Cài đặt & Chạy Local

### 1. Chuẩn bị Supabase
1.  Tạo project mới tại [Supabase](https://supabase.com/).
2.  Vào **SQL Editor**, copy nội dung file `supabase/schema.sql` và chạy (Run) để tạo bảng và cấu hình bảo mật (RLS).
3.  (Tùy chọn) Chạy file `supabase/seed.sql` để tạo dữ liệu mẫu.
4.  Vào **Project Settings > API**, lấy `Project URL`, `anon public` key và `service_role` key.

### 2. Cấu hình Code
1.  Clone repo về máy.
2.  Cài đặt thư viện:
    ```bash
    npm install
    ```
3.  Tạo file `.env.local` từ `.env.example`:
    ```bash
    cp .env.example .env.local
    ```
4.  Điền các key lấy được từ bước 1 vào `.env.local`.

### 3. Chạy ứng dụng
```bash
npm run dev
```
Truy cập `http://localhost:3000`.

---

## 🌐 Hướng dẫn Deploy lên Vercel

Cách dễ nhất để deploy Next.js là dùng Vercel.

1.  **Push code lên GitHub**:
    *   Tạo repo trên GitHub.
    *   Push toàn bộ code lên nhánh `main`.

2.  **Tạo Project trên Vercel**:
    *   Đăng nhập [Vercel](https://vercel.com).
    *   Chọn "Add New..." > "Project".
    *   Chọn repo GitHub bạn vừa push.

3.  **Cấu hình Environment Variables (Quan trọng)**:
    *   Tại màn hình "Configure Project" trên Vercel, mục **Environment Variables**, thêm 3 biến sau:
        *   `NEXT_PUBLIC_SUPABASE_URL`: (Lấy từ Supabase)
        *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`: (Lấy từ Supabase)
        *   `SUPABASE_SERVICE_ROLE_KEY`: (Lấy từ Supabase > Settings > API > service_role secret)
    *   *Lưu ý: `SUPABASE_SERVICE_ROLE_KEY` là bắt buộc để tính năng đếm lượt tải hoạt động.*

4.  **Deploy**:
    *   Nhấn **Deploy**.
    *   Chờ khoảng 1-2 phút. Vercel sẽ tự động build và cung cấp domain (ví dụ: `10csu-materials.vercel.app`).

---

## 🔐 Tài khoản Admin

Mặc định hệ thống chưa có Admin. Để tạo Admin:

1.  Truy cập trang `/admin/login` trên website đã deploy (hoặc localhost).
2.  Bạn sẽ không đăng ký được từ UI (để bảo mật).
3.  Vào **Supabase Dashboard > Authentication > Users**.
4.  Chọn "Add User" > "Create New User".
5.  Nhập email (ví dụ: `admin@10csu.edu`) và password.
6.  Quay lại trang Login và đăng nhập bằng tài khoản vừa tạo.

## 📂 Cấu trúc Thư mục

```
├── app/
│   ├── (public)/       # Route cho người dùng (Landing, Materials)
│   ├── admin/          # Route cho Admin (cần đăng nhập)
│   ├── api/            # Next.js API Routes (Backend logic)
│   └── layout.tsx      # Root layout
├── components/         # Reusable UI components (Card, Navbar...)
├── lib/
│   ├── supabase/       # Client/Server configuration
│   └── utils.ts        # Helper functions
├── supabase/
│   ├── schema.sql      # Cấu trúc Database & RLS policies
│   └── seed.sql        # Dữ liệu mẫu
└── public/             # Static assets
```
