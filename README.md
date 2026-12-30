# Petted – website tĩnh (React + Vite + TypeScript)

## Chạy
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # xuất ra dist/
    npm run preview   # xem bản build

## Deploy Vercel
Đẩy mã lên GitHub → Vercel "Add New Project" → Framework: Vite, Build: `npm run build`, Output: `dist`.
Hoặc chạy `npx vercel` trong thư mục này. Không cần biến môi trường. `vercel.json` đã có rewrite cho React Router.

## Hoạt động thật (trên trình duyệt)
Điều hướng, chọn cân nặng/hạt giống, giỏ hàng (thêm, chọn, xoá, tổng tiền, badge), lưu LocalStorage,
kiểm tra form, tạo đơn, trang xác nhận, huỷ đơn, danh sách đơn (/account), tìm kiếm gói.

## Chỉ là demo
Thanh toán thẻ/chuyển khoản (không thu dữ liệu thẻ, không trừ tiền), form liên hệ (không gửi đi).
Đơn hàng chỉ nằm trên trình duyệt người dùng, chủ cửa hàng KHÔNG nhận được.

## Cần xác nhận trước khi dùng thật
- Phí vận chuyển đang là 0: sửa `SHIPPING_FEE` trong `src/data/products.ts`.
- Số +9652759735 (đầu +965 là mã Kuwait) và domain Petted.com.vn.
- Gạch đầu dòng gói Cao Cấp được viết lại từ phần chi tiết (thiết kế chép nhầm gói Cơ Bản).
- Terms, Cookie Policy chưa có nội dung; link mạng xã hội trỏ về trang chủ Facebook/Instagram/X.
- Giỏ hàng không có ô số lượng (thiết kế không có); mỗi lựa chọn gói/cân nặng/hạt giống là một dòng.
- Một số ảnh được cắt từ ảnh thiết kế (độ nét 1x); nên thay bằng ảnh gốc nếu có.
