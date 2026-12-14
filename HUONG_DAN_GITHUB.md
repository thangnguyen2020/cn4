# Hướng dẫn đưa app "Biệt đội Công nghệ" lên GitHub Pages (từng bước)

App là các file tĩnh (không cần máy chủ). Chỉ cần làm một lần, sau đó mở link trên iPad.

## Các file trong thư mục
- `index.html`, `style.css`, `app.js`: giao diện và chức năng
- `data.js`: nội dung bài học và câu hỏi (có thể sửa chữ ở đây)
- `assets/cun-bi.jpg`: hình Cún Bi gốc, giữ nguyên, không chỉnh sửa
- `.nojekyll`: file rỗng, cứ để nguyên

## Bước 1. Tạo kho (repository) mới
1. Vào https://github.com và đăng nhập.
2. Bấm dấu **+** góc trên bên phải, chọn **New repository**.
3. Đặt tên, ví dụ `cong-nghe-4`. Chọn **Public**. Bấm **Create repository**.

## Bước 2. Tải file lên
0. Giải nén file `cong-nghe-4.zip` trước (GitHub không tự giải nén file zip). Tải lên các file BÊN TRONG, không tải file zip.
1. Trong kho vừa tạo, bấm **uploading an existing file** (hoặc Add file → Upload files).
2. Kéo thả TOÀN BỘ file và thư mục `assets` (kể cả `.nojekyll` nếu máy cho phép; nếu không có cũng không sao).
3. Kéo xuống, bấm **Commit changes**.

## Bước 3. Bật GitHub Pages
1. Vào **Settings** → **Pages** (cột bên trái).
2. Mục **Branch** chọn `main`, thư mục `/ (root)`, bấm **Save**.
3. Đợi 1–2 phút, tải lại trang, sẽ thấy dòng "Your site is live at https://TÊN-BẠN.github.io/cong-nghe-4/".

## Bước 4. Mở trên iPad
1. Mở Safari, vào link ở bước 3.
2. Để có biểu tượng như app: bấm nút **Chia sẻ** → **Thêm vào Màn hình chính**.

## Lưu ý
- Tiến độ lưu ngay trên iPad (trong Safari). Xoá dữ liệu trang web hoặc dùng chế độ riêng tư sẽ mất tiến độ. Mỗi iPad/trình duyệt có dữ liệu riêng.
- Giọng đọc dùng giọng tiếng Việt có sẵn của iPad. Nếu im lặng: vào **Cài đặt → Trợ năng → Nội dung đọc → Giọng nói → Tiếng Việt** để tải giọng, và kiểm tra công tắc im lặng.
- Khu vực bố mẹ không dùng PIN: để vào cần giải một phép tính (nhân hoặc trừ) mỗi lần.
- Đề kiểm tra chọn được 25 hoặc 35 phút. Kết quả 15 lần làm đề gần nhất hiện ở mục Ôn tập và ở Khu vực bố mẹ.
- Sửa nội dung: mở `data.js` trên GitHub (biểu tượng cây bút), sửa chữ, bấm Commit.
