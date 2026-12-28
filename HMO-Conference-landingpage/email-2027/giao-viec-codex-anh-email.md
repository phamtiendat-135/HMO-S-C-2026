# Giao việc cho Codex: ảnh đầu thư cho email Hội nghị Khoa học Sinh viên năm 2027 (thiết kế mới, 28/12)

## Bối cảnh
Email HTML gửi sinh viên Khoa Khí tượng Thủy văn và Hải dương học (ĐH KHTN – ĐHQGHN).
File email: `HMO-Conference-landingpage/email-2027/email-moi-dang-ky-2027.html` (nhánh `claude/project-thread-8fanle`).
Thiết kế mới nền trắng, tươi sáng: thanh logo trắng → **ảnh đầu thư** → tiêu đề chữ navy "Hội nghị Khoa học Sinh viên năm 2027" (chữ HTML, không nằm trong ảnh) → nút cam → các thẻ lợi ích nhiều màu → lộ trình các mốc thời gian.
Hiện đã có ảnh tạm dạng minh họa phẳng: 3 sinh viên đứng cạnh màn chiếu có biểu đồ mưa, đường quá trình lũ và sóng biển, nền trời xanh nhạt. Việc này là thay ảnh tạm bằng ảnh đẹp hơn, cùng ý tưởng.

## Việc cần làm
Tạo đúng 1 ảnh và GHI ĐÈ file:

`HMO-Conference-landingpage/email-2027/img/hero-2027.jpg`

- Kích thước: **1200 × 600 px** (email hiển thị 600 × 300; trên điện thoại còn khoảng 350 px ngang).
- Định dạng: JPEG, chất lượng ~82, dung lượng **dưới 250 KB**.
- Không đổi tên file, không sửa file HTML, không đụng các icon trong `img/`.

## Nội dung ảnh
- 3–4 sinh viên Việt Nam (nam và nữ, trang phục sinh viên bình thường, đeo thẻ hội nghị) đang trình bày nghiên cứu: một bạn đứng chỉ vào màn chiếu hoặc poster, các bạn khác đứng nghe, cầm máy tính bảng hoặc sổ.
- Trên màn chiếu/poster là hình ảnh về khí tượng – thủy văn – hải dương: biểu đồ mưa dạng cột, đường quá trình lũ, đường sóng, ảnh mây vệ tinh hoặc bản đồ biển. Chỉ là hình, **không có chữ đọc được**.
- Không khí: học thuật, tươi, tự tin.

## Phong cách
- Chọn một trong hai, ưu tiên (a):
  (a) Ảnh chụp chân thực, ánh sáng tự nhiên, phòng hội thảo sáng sủa;
  (b) Minh họa phẳng (flat illustration) chất lượng cao, cùng tinh thần ảnh tạm hiện có.
- **Không siêu thực, không phát sáng neon, không hiệu ứng viễn tưởng.**
- Bảng màu khớp email: nền sáng (trắng, xanh trời nhạt `#DCEFFB`), xanh navy `#0A2E5C`, xanh biển `#1B4E8F`, xanh trời `#60C0F0`, điểm nhấn cam san hô `#F07850` (áo, dây thẻ, chi tiết poster).
- Mép dưới ảnh sáng (trắng hoặc xanh rất nhạt) để chuyển mượt xuống phần tiêu đề nền trắng.
- Chủ thể ở giữa, không để chi tiết quan trọng sát mép trái/phải.

## Không được có
- Chữ, số đọc được, logo trường/khoa/thương hiệu, watermark.
- Khuôn mặt người nổi tiếng hoặc người thật nhận ra được.
- Hình ảnh thảm họa gây sợ hãi.

## Kiểm tra trước khi xong
1. `python -c "from PIL import Image; im=Image.open('HMO-Conference-landingpage/email-2027/img/hero-2027.jpg'); print(im.size, im.format)"` phải in `(1200, 600) JPEG`.
2. Dung lượng file < 250 KB.
3. Commit lên nhánh `claude/project-thread-8fanle` với message `Email 2027: ảnh đầu thư từ Codex`, rồi push.

Ảnh tự hiện trong email sau khi push (email lấy ảnh từ raw.githubusercontent.com của nhánh này; có thể mất khoảng 5 phút).
