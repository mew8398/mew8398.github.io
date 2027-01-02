# Mèo Siêu Quậy

[Trang chính](https://mew8398.github.io/) · [Tình trạng](TINH-TRANG.md) · [Chạy thủ công](https://github.com/mew8398/mew8398.github.io/actions/workflows/pages.yml)

- Sửa nội dung trong data/*.json. Giao diện dùng chung nằm ở index.html, base.js, site.js, base.css và site.css. Thư mục dist được tạo lại khi chạy. Không sửa dist.
- Bật hoặc tắt từng phần trong settings.json. calendar.json nhận lịch công khai đã lọc từ bản xuất do chủ trang cung cấp. Giữ sự kiện chưa đủ giờ ở pending. Không lưu ghi chú riêng, thông tin liên hệ hay khóa. Không quét Meta AI.
- GitHub Actions chạy khi thay đổi main, khi bấm Run workflow và hằng ngày lúc 05:17 giờ Việt Nam. Chỉ triển khai sau kiểm tra. Không force push. Không dùng AI.
- Node 24: chạy `node check.mjs` để dựng và kiểm tra. Để chạy thử trình duyệt, cài Chrome và `npm install --no-save playwright-core@1.55.1 robots-parser@3.0.1`, đặt CHROME_PATH nếu cần, rồi chạy `node check.mjs --update --browser`. Lần tách bản cũ duy nhất cần ImageMagick.
- Wikimedia Analytics [CC0](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/access-policy.html), chỉ lấy tổng lượt đọc từng bài, giữ ngày cũ khi lỗi. Kiểm tra robots.txt trước mỗi đợt. HEAD chỉ cho liên kết được phép. Chưa có API được cấp phép cho lịch bán vé, BXH nhạc và tiểu sử. Cần biên tập riêng.
