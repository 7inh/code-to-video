# code-to-video

**Thế giới mọc ra từ code**: phim hoạt hình 3D dài 50 giây, phong cách anime, sinh ra hoàn toàn bằng code (three.js + GLSL). Không dùng ảnh hay mô hình 3D có sẵn.

![Phù thuỷ nhỏ trên cánh đồng](preview.jpg)

## Xem

Mở `index.html` bằng trình duyệt có WebGL 2. Cần mạng để tải three.js và phông chữ từ CDN.

- Kéo thanh thời gian để tua, phím cách để dừng hoặc phát.
- Bấm **Tự chỉnh** để đổi hướng nắng, số lá, màu lá, gió, cỏ, rêu và xoay cảnh.

## Xuất MP4

Cần Node.js và ffmpeg.

```sh
npm install playwright
npx playwright install chromium
node render.js 4   # 4 luồng, ra file phim.mp4 (1280×720, 24 hình/giây, không tiếng)
```
