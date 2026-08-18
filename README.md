# Dayflow

To-do app giao diện pastel, xây dựng với React, Vite và Supabase Auth.

## Chạy dự án

```bash
npm install
npm run dev
```

Sau đó mở địa chỉ Vite hiển thị trong terminal (mặc định là `http://localhost:5173`).

## Kết nối authentication

1. Tạo một project Supabase.
2. Sao chép `.env.example` thành `.env.local` và điền Project URL cùng Publishable key từ Supabase.
3. Trong **Authentication → URL Configuration**, thêm `http://localhost:5173` vào Redirect URLs. Thêm URL production khi deploy.
4. Bật **Confirm email** để tài khoản mới phải xác thực email.
5. Nếu muốn dùng Google, bật provider Google trong **Authentication → Providers** và khai báo OAuth client ID/secret của bạn.

Không đưa `service_role` hoặc `secret key` vào ứng dụng frontend hay `.env.local` đã commit. Chỉ dùng Publishable key (hoặc Anon key legacy) ở đây.

## Chức năng auth hiện có

- Đăng ký email/mật khẩu và email confirmation
- Đăng nhập, session tự làm mới và đăng xuất
- Google OAuth
- Quên mật khẩu và đặt lại mật khẩu qua email
- Password policy: 8+ ký tự, có chữ hoa và chữ số
- Protected route cho toàn bộ dashboard
- Chống open redirect khi quay lại trang trước khi đăng nhập

## Cấu trúc thư mục

```text
src/
├── api/supabase/       # client giao tiếp backend
├── app/                # thành phần cấp ứng dụng
├── features/auth/      # module authentication độc lập
├── pages/auth/         # các màn hình authentication
├── pages/dashboard/    # màn hình dashboard
└── shared/             # component dùng chung
```
