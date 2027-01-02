# oruslab

Trang web của [orus-engine](https://github.com/al0468/orus-engine): cách Orus vận hành, video, tài liệu và chạy thử cảnh, giao diện Việt/Anh.

## Chạy

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # tạo thư mục out/

## Chỉnh nội dung

- Video mới: thêm vào đầu danh sách trong `data/videos.ts`.
- Liên kết GitHub, YouTube: `data/links.ts`.
- Nội dung trang chủ: `data/home.ts`.
- Chữ giao diện hai ngôn ngữ: `components/i18n.tsx`.
- Thư viện có bản mới: `npm run sync -- ../orus-engine` (bản clone đã `npm install`); lệnh này đóng gói lại phần chạy thử, tài liệu, ví dụ và logo.
