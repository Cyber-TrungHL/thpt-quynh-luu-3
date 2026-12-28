# Website Trường THPT Quỳnh Lưu 3

Web tĩnh làm bằng [Astro](https://astro.build) và Tailwind CSS. Mỗi lần đẩy lên nhánh `main`, GitHub Actions tự kiểm tra, build và đưa lên GitHub Pages.

Địa chỉ: https://cyber-trunghl.github.io/thpt-quynh-luu-3/

## Chạy trên máy

Cần Node.js 22 trở lên.

```
npm install
npm run dev      # xem thử tại http://localhost:4321/thpt-quynh-luu-3/
npm run check    # kiểm tra lỗi
npm run build    # tạo bản chạy thật trong thư mục dist/
```

## Thêm bài viết

1. Đặt ảnh (webp, rộng tối đa 1600px) vào `public/media/articles/<mã bài>/`, kèm bản rộng 640px có đuôi `-640.webp`.
2. Tạo file `src/data/articles/<mã bài>.json`. Cách dễ nhất là chép một file có sẵn rồi sửa. Ý nghĩa từng trường nằm trong [docs/data-contract.md](docs/data-contract.md).
3. Chạy `npm run check`, rồi commit và đẩy lên `main`.

Bài thời khóa biểu dùng `"category": "thoi-khoa-bieu"` và khai báo file trong `attachments`. Bài mới nhất tự lên đầu trang Thời khóa biểu.

Không đăng danh sách có ngày sinh, số điện thoại, số báo danh của học sinh hoặc số tài khoản ngân hàng.

## Sửa thông tin chung

| Nội dung | File |
|---|---|
| Điện thoại, email, địa chỉ, menu | `src/lib/site.ts` |
| Lịch sử, thành tích, hiệu trưởng, giới thiệu | `src/data/pages/` |
| Thư viện ảnh | `src/data/gallery.json` |
| Màu, chữ | `src/styles/global.css`, quy tắc ở `design-system/MASTER.md` |

## Chuyển sang tên miền của trường

Trong `.github/workflows/deploy.yml`, đổi `SITE_URL` thành `https://thptquynhluu3.edu.vn` và `SITE_BASE` thành `/`, thêm file `public/CNAME` chứa tên miền, rồi trỏ DNS về GitHub Pages. Đường dẫn bài viết cũ của trường tự chuyển sang bài tương ứng trên web mới.

Giao diện theo bộ quy tắc [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).
