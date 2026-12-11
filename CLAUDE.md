# Khoi Git — repo phát hành và tài liệu

Repo này chứa bộ cài, README, trang GitHub Pages và ảnh chụp của Khoi Git. Mã nguồn app nằm ở repo `DinhVietKhoi/khoi-git`, không phải ở đây.

## Cấu trúc

- `README.md`: bản ngắn. Tên app, nút tải, link sang trang Pages, bảng file tải. Không viết chi tiết tính năng hay hướng dẫn ở đây.
- `docs/index.html`: trang giới thiệu và hướng dẫn cài đặt, cập nhật, gỡ cài đặt, đăng nhập.
- `docs/app.js`: lấy bản mới nhất và danh sách file từ GitHub API, hiển thị ghi chú release.
- `docs/style.css`: giao diện tối, màu accent `#7c93ff`.
- `docs/*.png`: ảnh chụp app (graph, diff, tìm trong file).

GitHub Pages phục vụ thư mục `docs/` trên nhánh `main`. Địa chỉ: https://dinhvietkhoi.github.io/khoi-git-releases/

## Khi app có thay đổi

Mỗi khi `khoi-git` có thay đổi về tính năng, giao diện, phím tắt, cách cài, cách cập nhật hay cách gỡ, phải cập nhật tài liệu trong cùng đợt release:

1. Tính năng mới hoặc đổi hành vi: sửa phần tương ứng trong `docs/index.html`. Nếu có thêm mục lớn, thêm vào mục lục trên cùng.
2. Giao diện đổi đáng kể: chụp lại ảnh liên quan vào `docs/` và giữ tên file cũ nếu có thể.
3. Đổi cách cài, cách cập nhật, yêu cầu hệ thống: sửa cả `docs/index.html` và `README.md` nếu README có nhắc tới.
4. Badge phiên bản tự cập nhật, không sửa tay số phiên bản.
5. Sau khi push, kiểm trang Pages đã build (`gh api repos/DinhVietKhoi/khoi-git-releases/pages/builds/latest`) và mở lại trang xem đúng.

Ghi chú release trên GitHub lấy từ tag của `khoi-git`. Khi viết tag mới, mô tả ngắn các thay đổi người dùng thấy được, vì trang Pages hiển thị lại nguyên văn.

## Ảnh chụp

- Chỉ chụp từ repo demo tên giả (ví dụ `acme-shop`), không chụp repo thật của công ty.
- Ẩn avatar, số thông báo và mọi thông tin cá nhân trước khi chụp.
- Ảnh PNG, chiều rộng khoảng 1100–1400 px.

## Quy ước

- Tiếng Việt có dấu. Tên tính năng và phím tắt giữ đúng như trong app.
- Không thêm thư viện, không cần build. Trang là HTML, CSS và JS thuần.
- Không dùng emoji trong tiêu đề. Không thêm badge màu.
- Commit message theo kiểu Conventional Commits, ví dụ `docs: ...`.
- Không đưa thông tin cá nhân, token hay tên repo công ty vào tài liệu.
