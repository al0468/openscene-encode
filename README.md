# openscene-lab

Trang web của [openscene](https://github.com/al0468/openscene): giới thiệu, tài liệu, chạy thử cảnh ngay trên trình duyệt và công cụ video.

## Chạy

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # tạo thư mục out/

## Cập nhật khi thư viện có bản mới

    git clone https://github.com/al0468/openscene ../openscene && (cd ../openscene && npm ci --ignore-scripts)
    npm run sync -- ../openscene

Lệnh này tạo lại `public/play/openscene.js`, `public/play/fonts.css`, `public/brand/`, `content/README.md` và `data/`.
Các file đó được commit để máy build (Vercel) không cần tải thư viện.

## Thêm video lên trang chủ

Sửa `data/videos.ts`.

## Giới hạn

- Xem trước trên web không có âm thanh, motion blur và không xuất MP4.
- Ghép video chạy bằng ffmpeg.wasm (thành phần GPL); video lớn có thể làm trình duyệt điện thoại bị sập.
