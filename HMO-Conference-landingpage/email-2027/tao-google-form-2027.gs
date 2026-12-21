/**
 * Tạo Google Form đăng ký Hội nghị Khoa học Sinh viên năm 2027
 * và một Google Sheet nhận câu trả lời.
 * Cách chạy: script.google.com → Dự án mới → dán toàn bộ → Chạy hàm taoFormDangKy2027
 * → cho phép quyền → xem link trong Nhật ký thực thi (Execution log).
 */
function taoFormDangKy2027() {
  const form = FormApp.create('Đăng ký tham gia Hội nghị Khoa học Sinh viên năm 2027');
  form.setDescription(
    'Khoa Khí tượng Thủy văn và Hải dương học, Trường ĐH Khoa học Tự nhiên – ĐHQGHN.\n' +
    'Hạn đăng ký: [dd/mm/2027]. Mọi thắc mắc xin liên hệ datpt@hus.edu.vn.');
  form.setConfirmationMessage('Cảm ơn bạn đã đăng ký. Ban tổ chức sẽ liên hệ qua email trong thời gian sớm nhất.');
  form.setAllowResponseEdits(true);

  // Các trường giống form 2026, đổi cho sinh viên
  form.addTextItem().setTitle('Họ và tên').setRequired(true);
  form.addTextItem().setTitle('Email').setRequired(true)
      .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  form.addTextItem().setTitle('Số điện thoại');
  form.addTextItem().setTitle('Mã sinh viên').setRequired(true);
  form.addTextItem().setTitle('Lớp / Khóa / Ngành').setHelpText('Ví dụ: K68 Hải dương học').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Hình thức tham gia').setRequired(true)
      .setChoiceValues(['Trình bày báo cáo', 'Tham dự (không trình bày)']);
  form.addMultipleChoiceItem().setTitle('Tham dự').setRequired(true)
      .setChoiceValues(['Trực tiếp', 'Trực tuyến']);

  // Dành cho sinh viên trình bày báo cáo
  form.addSectionHeaderItem().setTitle('Thông tin báo cáo')
      .setHelpText('Chỉ điền nếu bạn đăng ký trình bày báo cáo.');
  form.addTextItem().setTitle('Tên báo cáo');
  form.addTextItem().setTitle('Giảng viên hướng dẫn');
  form.addParagraphTextItem().setTitle('Tóm tắt báo cáo').setHelpText('Khoảng 200–300 từ.');

  const ss = SpreadsheetApp.create('Đăng ký Hội nghị KHSV 2027 (câu trả lời)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('Link gửi sinh viên (dán vào nút trong email): ' + form.getPublishedUrl());
  Logger.log('Link sửa form: ' + form.getEditUrl());
  Logger.log('Sheet câu trả lời: ' + ss.getUrl());
}
