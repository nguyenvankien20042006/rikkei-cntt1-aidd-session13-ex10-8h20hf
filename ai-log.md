# AI Log - S13 Bài 10

## Thông tin phiên làm việc
- Ngày: 2023-10-25
- Tác giả: Sinh viên CNTT1
- Mục tiêu: Thực hiện tính năng lọc phòng theo số người và so sánh 2 cách review.

## Nhật ký tương tác
1. **Yêu cầu tính năng**: Xây dựng tính năng lọc phòng theo sức chứa (capacity).
2. **Lượt A (Cùng hội thoại)**:
   - Prompt: "Hãy review lại commit vừa thực hiện để tìm lỗi logic và bảo mật."
   - Phản hồi: AI chỉ ra lỗi thiếu validate số âm và đề xuất refactor controller.
3. **Lượt B (Hội thoại mới)**:
   - Prompt: "Hãy review lại commit vừa thực hiện để tìm lỗi logic và bảo mật." (trên session mới)
   - Phản hồi: AI chỉ ra lỗi validate và trùng lặp logic service layer.