# openscene-encode

Website Next.js ghép 2 hay nhiều video ngay trong trình duyệt bằng ffmpeg.wasm.

## Chạy

    npm install
    npm run dev      # http://localhost:3000

## Đưa lên mạng

    npm run build    # tạo thư mục out/, đặt lên static host bất kỳ (ở gốc domain)

## Giới hạn

- Encode lại chạy đơn luồng nên chậm; video 1080p dài có thể mất rất lâu.
- File kết quả nằm trong bộ nhớ trình duyệt; video lớn có thể làm tab hết bộ nhớ.
- Xem trước trong trình duyệt phụ thuộc codec mà trình duyệt hỗ trợ.
