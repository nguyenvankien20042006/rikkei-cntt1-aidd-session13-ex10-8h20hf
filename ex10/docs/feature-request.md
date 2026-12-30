# Feature Request: Lọc phòng theo số người

## Mô tả
Cho phép người dùng tìm kiếm và lọc danh sách phòng dựa trên số lượng khách tối đa (capacity) mà phòng đó có thể chứa.

## Yêu cầu kỹ thuật
- Thêm tham số `capacity` vào API tìm kiếm phòng.
- Kiểm tra hợp lệ (`capacity > 0`).
- Trả về danh sách phòng phù hợp hoặc thông báo không tìm thấy.