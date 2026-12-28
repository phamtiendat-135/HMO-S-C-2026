# Giao việc cho Codex: ảnh đầu thư (hero) cho email Hội nghị Khoa học Sinh viên năm 2027

## Bối cảnh
Email HTML mời sinh viên Khoa Khí tượng Thủy văn và Hải dương học (ĐH KHTN – ĐHQGHN) đăng ký Hội nghị Khoa học Sinh viên năm 2027.
File email: `HMO-Conference-landingpage/email-2027/email-moi-dang-ky-2027.html` (nhánh `claude/project-thread-8fanle`).
Ảnh nằm ngay dưới thanh logo, phía trên tiêu đề "Hội nghị Khoa học Sinh viên năm 2027" (tiêu đề là chữ HTML, KHÔNG nằm trong ảnh).
Hiện đã có một ảnh tạm (minh họa phẳng mây – mặt trời – sóng biển). Việc này là thay ảnh tạm bằng ảnh đẹp hơn.

## Việc cần làm
Tạo đúng 1 ảnh và GHI ĐÈ file:

`HMO-Conference-landingpage/email-2027/img/hero-2027.jpg`

- Kích thước: **1200 × 560 px** (email hiển thị 600 × 280, ảnh gấp đôi cho màn hình nét).
- Định dạng: JPEG, chất lượng ~82, dung lượng **dưới 250 KB**.
- Không đổi tên file, không sửa file HTML.

## Nội dung ảnh
Một cảnh chân thực, đúng nội dung, ánh sáng tự nhiên:
- Một nhóm 3–4 sinh viên Việt Nam (nam và nữ, áo sơ mi/áo khoác bình thường) đứng cạnh một poster khoa học hoặc màn chiếu, trên đó có biểu đồ/bản đồ về thời tiết, mưa, dòng chảy sông, sóng biển (chỉ là hình ảnh biểu đồ, không có chữ đọc được).
- Hậu cảnh gợi khí tượng – thủy văn – hải dương: cửa sổ lớn nhìn ra bầu trời có mây, hoặc trên màn chiếu là ảnh vệ tinh mây/bản đồ biển.
- Không khí: học thuật, tươi, tích cực.

## Phong cách
- Ảnh chụp chân thực hoặc minh họa bán chân thực; **không siêu thực, không phát sáng neon, không hiệu ứng viễn tưởng**.
- Tông màu hài hòa với nhận diện của Khoa: xanh navy `#0A2E5C`, xanh biển `#1B4E8F`, xanh trời `#60C0F0`, điểm nhấn cam san hô `#F07850` (ví dụ màu áo, dây đeo thẻ, chi tiết poster).
- Mép dưới ảnh nên hơi tối/xanh navy để chuyển mượt sang khối tiêu đề màu `#0A2E5C` ngay bên dưới.
- Bố cục để chủ thể ở giữa; trên điện thoại ảnh bị thu nhỏ còn ~360 px ngang, nên tránh chi tiết quá nhỏ.

## Không được có
- Chữ, số đọc được, logo trường/khoa/thương hiệu, watermark.
- Khuôn mặt người thật nổi tiếng hoặc nhận ra được.
- Hình ảnh thảm họa gây sợ hãi (bão đổ nhà, lũ lụt có người).

## Kiểm tra trước khi xong
1. `python -c "from PIL import Image; im=Image.open('HMO-Conference-landingpage/email-2027/img/hero-2027.jpg'); print(im.size, im.format)"` phải in `(1200, 560) JPEG`.
2. Dung lượng file < 250 KB.
3. Commit lên đúng nhánh `claude/project-thread-8fanle` với message: `Email 2027: ảnh đầu thư từ Codex`, rồi push.

Sau khi push, ảnh tự hiện trong email (email lấy ảnh từ raw.githubusercontent.com của nhánh này; có thể mất ~5 phút để cập nhật).
