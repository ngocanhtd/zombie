ENGLISH ZOMBIE GARDEN V27 – PWA

CÁCH ĐƯA LÊN GITHUB PAGES
1. Giải nén gói này.
2. Mở repository GitHub đang chứa game.
3. Tải lên TOÀN BỘ nội dung bên trong thư mục này vào cùng thư mục gốc repository, gồm index.html, manifest.webmanifest, sw.js và thư mục icons.
4. Nếu GitHub hỏi ghi đè index.html, hãy xác nhận. Không xóa các dữ liệu JSON sao lưu của bạn.
5. Vào Settings > Pages, chọn Deploy from a branch, branch main, folder /(root), Save.
6. Mở URL GitHub Pages bằng Chrome Android. Chọn menu ⋮ > Install app / Cài đặt ứng dụng.
7. Mở từ biểu tượng English Zombie Garden trên màn hình chính. Xoay ngang điện thoại.

LƯU Ý
- V27 giữ nguyên logic game và khóa lưu dữ liệu localStorage như V26; dữ liệu đang có trên thiết bị không tự mất khi cập nhật cùng origin.
- Service worker cache vỏ ứng dụng để có thể mở lại offline; tài nguyên MP3 được nhập trong game vẫn nằm trong bộ nhớ trình duyệt của thiết bị.
- Để cập nhật sau này, tải các file mới lên cùng repository. Nếu máy vẫn hiện bản cũ, đóng hẳn ứng dụng rồi mở lại hoặc xóa dữ liệu cache trang web.
- display fullscreen và khóa landscape tùy mức hỗ trợ của Chrome/Android; một số thiết bị vẫn giữ thanh điều hướng hệ thống.
