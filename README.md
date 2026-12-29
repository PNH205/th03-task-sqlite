# TH03: Quản lý công việc với SQLite

Ứng dụng quản lý công việc viết bằng React Native và Expo. Dữ liệu lưu trong SQLite trên máy nên vẫn còn khi mở lại ứng dụng.

## Thông tin sinh viên

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B
- GitHub: https://github.com/PNH205/th03-task-sqlite

## Chức năng

- Thêm, sửa, xóa công việc, hỏi lại trước khi xóa.
- Đánh dấu hoàn thành. Thẻ tiến độ cho biết còn bao nhiêu việc, mỗi việc là một đoạn trên thanh.
- Lọc theo tất cả, đang làm, đã xong.
- Tìm công việc, gõ không dấu vẫn tìm được.
- Chuyển nền sáng hoặc tối. Lần đầu mở theo cài đặt của máy.
- Báo lỗi khi tên công việc để trống hoặc chỉ có khoảng trắng.

## Cơ sở dữ liệu

Tập tin `tasks.db`, bảng `tasks`:

| Cột | Kiểu | Ý nghĩa |
| --- | --- | --- |
| `id` | INTEGER, khóa chính, tự tăng | Mã công việc |
| `title` | TEXT | Tên công việc |
| `completed` | INTEGER | 0 là chưa xong, 1 là đã xong |
| `created_at` | TEXT | Thời điểm tạo |

Giá trị người dùng nhập được truyền vào câu lệnh SQL qua dấu `?` để tránh SQL injection.

## Công nghệ

React Native, Expo SDK 58, `expo-sqlite`, React Hooks, `FlatList`, `Modal`, `Animated`, `Context`. Phông chữ Bricolage Grotesque và Be Vietnam Pro từ Google Fonts.

## Cấu trúc

```text
App.js                         Màn hình chính
src/theme.js                   Màu sắc, phông chữ và giới hạn ký tự
src/useAppFonts.js             Nạp phông chữ và biểu tượng, thử lại khi mạng yếu
src/db/tasksDb.js              Tạo bảng và các câu lệnh SQL
src/components/ProgressCard.js Thẻ tiến độ
src/components/TaskRow.js      Một dòng công việc
src/components/FilterTabs.js   Bộ lọc trạng thái
src/components/SearchBox.js    Ô tìm kiếm
src/components/Dialog.js       Hộp thoại sửa và xóa
src/components/IconButton.js   Nút biểu tượng
src/components/FadeIn.js       Hiệu ứng xuất hiện
metro.config.js                Cấu hình để SQLite chạy trên trình duyệt
```

## Cách chạy

Cần cài Node.js trước (bài này dùng Node.js 26).

```bash
git clone https://github.com/PNH205/th03-task-sqlite.git
cd th03-task-sqlite
npm install
npx expo start
```

- Xem trên máy tính: nhấn phím `w` để mở bằng trình duyệt.
- Xem trên điện thoại: cài ứng dụng Expo Go, cho điện thoại và máy tính dùng chung mạng Wi-Fi, rồi quét mã QR.
- Nếu điện thoại không kết nối được, chạy `npx expo start --tunnel ngrok`.

## Hình ảnh

### Danh sách trống

<img src="images/01-danh-sach-trong.png" alt="Danh sách trống" width="300">

### Báo lỗi khi để trống

<img src="images/02-bao-loi-de-trong.png" alt="Báo lỗi khi để trống" width="300">

### Danh sách công việc

<img src="images/03-danh-sach-cong-viec.png" alt="Danh sách công việc" width="300">

### Sửa công việc

<img src="images/04-sua-cong-viec.png" alt="Sửa công việc" width="300">

### Tìm kiếm

<img src="images/05-tim-kiem.png" alt="Tìm kiếm" width="300">

### Xác nhận xóa

<img src="images/06-xac-nhan-xoa.png" alt="Xác nhận xóa" width="300">

### Dữ liệu vẫn còn sau khi mở lại

<img src="images/07-du-lieu-con-sau-khi-mo-lai.png" alt="Dữ liệu vẫn còn sau khi mở lại" width="300">

### Nền tối

<img src="images/08-nen-toi.png" alt="Nền tối" width="300">

## Chạy trên iPhone bằng Expo Go

Nút bánh răng màu xanh trong ảnh là của Expo Go, không thuộc ứng dụng.

### Danh sách công việc (iPhone)

<img src="images/09-iphone-danh-sach.jpg" alt="Danh sách công việc trên iPhone" width="300">

## Kết quả kiểm thử

Bảng dưới kiểm thử trên Expo Web, khung màn hình cỡ điện thoại 390 x 844. Ứng dụng cũng đã mở và chạy được trên iPhone (iOS 16) bằng Expo Go.

| Trường hợp | Kết quả |
| --- | --- |
| Thêm khi tên trống hoặc chỉ có khoảng trắng | Báo lỗi, không thêm |
| Thêm bốn công việc | Danh sách hiện đủ bốn việc |
| Tên chứa câu lệnh `DROP TABLE tasks` | Lưu như chữ bình thường, bảng không bị ảnh hưởng |
| Đánh dấu hoàn thành | Thanh tiến độ tăng, việc chuyển xuống cuối |
| Sửa thành tên trống | Báo lỗi, giữ tên cũ |
| Tìm "nop bai" | Ra "Nộp bài TH03" |
| Xóa rồi chọn hủy | Công việc vẫn còn |
| Xóa và xác nhận | Công việc biến mất |
| Tải lại trang | Công việc và trạng thái vẫn còn |
