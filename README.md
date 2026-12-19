# HR Mini (khung mã Session 06)

Phần mềm quản lý nhân viên của phòng Nhân sự, phần JavaScript của môn WD-102. Đây là trạng thái chuẩn sau Session 05; đề bài là bài thực hành Session 06 trên LMS.

## Cách chạy

1. Mở thư mục `hr-mini/` bằng VS Code, chuột phải `index.html`, chọn "Open with Live Server". Không nhấp đúp mở tệp: trang mở bằng `file://` thì `fetch` bị chặn.
2. Chạy thử phần xử lý dữ liệu: `node js/employees.js`.
3. Cài ESLint một lần: `npm install`. Kiểm tra mã: `npx eslint .`.

## Cấu trúc

| Tệp | Vai trò |
|---|---|
| `index.html` | Trang Tổng quan (còn tĩnh) |
| `nhan-vien.html` | Trang Nhân viên: bảng, tìm theo tên, xoá |
| `them-nhan-vien.html` | Form thêm nhân viên |
| `dang-nhap.html` | Trang Đăng nhập (còn tĩnh) |
| `css/style.css` | Giao diện, biến màu trong `:root` |
| `js/employees.js` | Dữ liệu mẫu và hàm xử lý danh sách (Session 01-03) |
| `js/app.js` | Phần trang: DOM, sự kiện, lưu trữ, fetch (Session 04-05) |
| `data/employees.json` | 5 nhân viên mẫu, tải khi chưa có dữ liệu lưu |

## Lưu ý khi bắt đầu

- `npx eslint .` trên khung mã báo 30 lỗi `no-unused-vars`, tất cả nằm ở các hàm trống đánh dấu `TODO`. Viết xong thân hàm và gọi hàm đó thì lỗi tự hết.
- Khi `app.js` dùng thêm hàm của `employees.js`, thêm tên hàm vào dòng `/* global ... */` ở đầu `app.js`.
- Giữ nguyên `id`, `name`, `data-stat`, `data-page` trong HTML và `data-code` của hàng bảng.

## Trả lời mục 4 của đề

(Viết 4 câu trả lời của bạn ở đây.)
