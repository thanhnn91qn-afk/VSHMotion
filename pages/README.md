# Cảnh `page` — Canvas, WebGL, three.js

Ngoài các style HTML/CSS dựng sẵn, một cảnh có thể là **một trang tự viết**: vẽ tay
trên Canvas, shader WebGL, hay cảnh 3D three.js. Pipeline lo phần còn lại như mọi cảnh
khác: giọng đọc, độ dài theo lời đọc, đồng bộ dòng với lời, chuyển cảnh, nhạc, −14 LUFS,
phụ đề `.srt`.

```json
{
  "id": "p01", "style": "page", "page": "pages/bang-trang",
  "kicker": "Phần mềm dùng hằng ngày",
  "headline": "Mọi khâu đều nối về một hệ thống",
  "lines": ["Tiếp đón", "Khám bệnh", "Xét nghiệm"],
  "params": { "center": "FPT.eHospital" },
  "voice": "Mọi khâu trong bệnh viện đều nối về một hệ thống chung: tiếp đón, khám bệnh và xét nghiệm."
}
```

## Trang có sẵn

| Trang | Kiểu | Dùng khi | `params` |
|---|---|---|---|
| `pages/bang-trang` | Canvas 2D, bảng trắng vẽ tay | sơ đồ một trung tâm nối nhiều khâu, mỗi ô vẽ ra đúng lúc lời đọc nhắc tới | `center`, `accent` |
| `pages/may-chu-3d` | three.js + bloom | máy chủ, dữ liệu, an toàn thông tin: tủ rack tự lắp, dữ liệu chạy, vòm bảo vệ khép lại ở dòng cuối | `racks` |

Muốn kiểu khác: chọn trong [CATALOG.md](CATALOG.md) (99 style của lemo-opuscar), đọc
`STYLE.md` và demo của style đó trong bản sao tham khảo, rồi viết trang mới ở `pages/<tên>/`.

## Hợp đồng của một trang

Giống trang của lemo-opuscar, nên đọc được mã demo của họ:

- `window.READY = true` khi font và ảnh đã tải xong.
- `window.render(t)` vẽ khung hình tại `t` **giây**. Là hàm thuần của `t`: không
  `Date.now()`, không `Math.random()` không seed (dùng `mulberry` trong `/core/lib.js`),
  không giữ trạng thái từ khung trước — pipeline có thể gọi bất kỳ thời điểm nào.
- `window.TEXTS(t)` (nên có): `[{id, text, x0, y0, x1, y1}]` — chữ đang hiện và hộp của
  nó. Pipeline kiểm từng khối chữ ở trên màn hình đủ lâu để đọc (số ký tự ÷ 15 + 1,5 giây)
  và in `[doc kip]` nếu không đủ.
- `window.EV` (tuỳ chọn): `[{t, sfx, gain, pan, d}]` — tiếng động đúng khung hình, tổng
  hợp bằng `tools/page-sfx.py`: `click clack crash whoosh creak thump step ding pop rumble heartbeat`.

Pipeline đặt `window.VSH` trước khi trang chạy (xem `pageData` trong `pipeline.mjs`):
`dur` (giây, theo lời đọc), `w`, `h`, `portrait`, `kicker`, `headline`, `sub`, `lines`,
`chart`, `stat`, `value`, `voice`, `cues` (giây mà từng dòng được đọc tới), `params`,
`logo`, `photo`. `pages/_shared/vsh.js` đọc sẵn và có giá trị mẫu khi mở trang riêng.

Đường dẫn trong trang là tuyệt đối từ gốc repo (trang được phục vụ qua `page-server.mjs`):
`/core/lib.js`, `/core/three/post.js`, `/core/post/crt.js`, `/node_modules/three/...`,
`/assets/...`, `/pages/_shared/vsh.js`. Font tiếng Việt: `loadFonts()` → họ font `BVP`.

## Luật của bệnh viện vẫn giữ nguyên

Ảnh chỉ của bệnh viện; không lặp ảnh; che thông tin người bệnh; số trong `voice` viết
thành chữ; logo bệnh viện ở góc. Demo của lemo dùng ảnh, bản đồ, dữ liệu bên thứ ba —
không đưa vào clip.

## Kỹ thuật

- WebGL chạy trên GPU (Intel UHD 730). Máy không có GPU: `VSH_ANGLE=swiftshader` (chậm hơn).
- Cảnh `page` mở trong một trình duyệt riêng; các cảnh HTML vẫn chạy như cũ.
- Lỗi JavaScript trong trang làm dừng build ngay, không ra video hỏng.
