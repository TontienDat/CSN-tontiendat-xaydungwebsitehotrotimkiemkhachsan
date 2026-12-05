# Xây dựng website hỗ trợ tìm kiếm khách sạn

Đồ án Cơ sở ngành – Khoa Công nghệ Thông tin, Trường Kỹ thuật và Công nghệ, Trường Đại học Trà Vinh.

Website giúp du khách tìm khách sạn, nhà nghỉ, homestay, resort trên địa bàn tỉnh Vĩnh Long mới (gồm Vĩnh Long, Bến Tre cũ và Trà Vinh cũ, hợp nhất từ ngày 01/7/2025).

- **Xem trực tuyến:** https://tontiendat.github.io/CSN-tontiendat-xaydungwebsitehotrotimkiemkhachsan/
- **Mã nguồn:** https://github.com/TontienDat/CSN-tontiendat-xaydungwebsitehotrotimkiemkhachsan

---

## Thông tin tác giả

| | |
|---|---|
| Sinh viên thực hiện | **Tôn Tiến Đạt** |
| Mã số sinh viên | 110124022 |
| Lớp | DA24TTA |
| Email | `<điền email của bạn>` |
| Điện thoại | `<điền số điện thoại của bạn>` |
| GitHub | [TontienDat](https://github.com/TontienDat) |
| Giảng viên hướng dẫn | ThS. Võ Thành C |

Mọi góp ý hoặc câu hỏi về đồ án, vui lòng liên hệ qua email hoặc số điện thoại ở trên.

---

## Chức năng chính

- Tìm kiếm không cần gõ dấu (ví dụ gõ `con phung` vẫn ra Cồn Phụng), có gợi ý khi gõ và lưu 5 lần tìm gần nhất.
- 10 nút gợi ý nhanh: khách sạn 3–4 sao, homestay cù lao An Bình, có hồ bơi, dưới 500.000đ, gần Cồn Phụng…
- Bộ lọc theo vùng, xã/phường (theo tên mới sau sáp nhập), loại hình, hạng sao, giá, tiện ích; 5 cách sắp xếp.
- Tìm nơi lưu trú trong vòng 12 km quanh 11 điểm tham quan (tính bằng công thức Haversine).
- Trang chi tiết: thông tin, tiện ích, số điện thoại, bản đồ Google Maps, chỉ đường, khoảng cách đến điểm tham quan.
- Lưu nơi yêu thích, tạo và quản lý phiếu đặt phòng (lưu trên trình duyệt).
- Bản đồ lưu trú toàn tỉnh, điểm tham quan, thư viện ảnh, kinh nghiệm du lịch và 9 món đặc sản.
- Giao diện chạy tốt trên máy tính và điện thoại.

## Dữ liệu

- 187 nơi lưu trú thuộc 46 xã, phường, lấy từ trang “Khách sạn – Nhà nghỉ” của Cổng thông tin điện tử tỉnh Vĩnh Long (vinhlong.gov.vn).
- Địa chỉ được đổi sang tên xã, phường mới theo Nghị quyết 1687/NQ-UBTVQH15, tra cứu tại sapnhap.bando.com.vn.
- Hình ảnh lấy từ Wikimedia Commons theo giấy phép Creative Commons, có ghi tên tác giả trên từng ảnh.

## Công nghệ sử dụng

- HTML5, CSS3, JavaScript thuần (không dùng thư viện ngoài)
- Google Maps (bản đồ nhúng, Maps URLs; Places API nếu có khóa)
- localStorage để lưu dữ liệu trên trình duyệt
- GitHub Pages để đưa website lên mạng

## Cấu trúc thư mục

```
CSN-tontiendat-xaydungwebsitehotrotimkiemkhachsan/
├── index.html          # khung trang
├── style.css           # giao diện
├── script.js           # dữ liệu và xử lý
├── images/             # ảnh riêng của khách sạn (nếu có)
├── setup/              # hướng dẫn cài đặt, dữ liệu thử
├── progress-report/    # báo cáo tiến độ hằng tuần
├── thesis/
│   ├── doc/            # báo cáo đồ án dạng .docx
│   ├── pdf/            # báo cáo đồ án dạng .pdf
│   ├── html/           # tài liệu dạng web (nếu có)
│   ├── abs/            # slide, video demo
│   └── refs/           # tài liệu tham khảo
└── README.md
```

## Cách chạy

**Cách 1: xem trực tuyến.** Mở địa chỉ https://tontiendat.github.io/CSN-tontiendat-xaydungwebsitehotrotimkiemkhachsan/

**Cách 2: chạy trên máy.**

1. Tải mã nguồn: bấm **Code → Download ZIP**, hoặc dùng lệnh:
   ```bash
   git clone https://github.com/TontienDat/CSN-tontiendat-xaydungwebsitehotrotimkiemkhachsan.git
   ```
2. Giải nén, giữ ba tập tin `index.html`, `style.css`, `script.js` trong cùng một thư mục.
3. Mở `index.html` bằng Chrome hoặc Edge. Cũng có thể mở thư mục bằng VS Code và dùng tiện ích Live Preview.
4. Cần có mạng để hiện bản đồ, phông chữ và ảnh. Tìm kiếm, lọc và đặt phòng vẫn dùng được khi không có mạng.

### Bật ảnh thật từ Google (không bắt buộc)

1. Vào Google Cloud Console, tạo dự án, bật **Maps JavaScript API**, **Places API (New)** và **Maps Embed API**.
2. Tạo khóa API, giới hạn khóa chỉ dùng cho `https://tontiendat.github.io/*` và đặt hạn mức mỗi ngày.
3. Dán khóa vào dòng `const GOOGLE_API_KEY = "";` trong `script.js`.

## Hạn chế và hướng phát triển

- Phiếu đặt phòng chỉ lưu trên trình duyệt, khách sạn chưa nhận được → sẽ làm thêm máy chủ và cơ sở dữ liệu.
- Mới có 25/187 nơi có giá và tiện ích → bổ sung dữ liệu, làm trang cho chủ khách sạn tự cập nhật.
- Chưa có đánh giá của người dùng và bản tiếng Anh.

## Kết quả kiểm thử

26/26 trường hợp kiểm thử tự động (Playwright) đều đạt; mỗi lần lọc kết quả mất khoảng 5 ms.

---

© 2026 Tôn Tiến Đạt – Đồ án Cơ sở ngành, Trường Đại học Trà Vinh.
