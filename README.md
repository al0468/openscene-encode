# openscene-lab

Trang web của [openscene](https://github.com/al0468/openscene): video, giới thiệu thư viện và tài liệu, giao diện Việt/Anh.

## Chạy

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # tạo thư mục out/

## Chỉnh nội dung

- Video mới: thêm vào đầu danh sách trong `data/videos.ts`.
- Liên kết GitHub, YouTube: `data/links.ts`.
- Chữ giao diện hai ngôn ngữ: `components/i18n.tsx`.
- Thư viện có bản mới: `npm run sync -- ../openscene`.
