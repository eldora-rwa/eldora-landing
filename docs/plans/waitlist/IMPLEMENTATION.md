# /waitlist — kết quả triển khai

Ngày 2026-12-18, theo plan đã duyệt và API user cung cấp.

Cập nhật theo yêu cầu tiếp theo: toàn bộ text UI đổi thành Waitlist. Business chưa có API nên nút đăng ký hiển thị “Coming soon”, disabled, và submit handler chặn Business (bao gồm submit bằng Enter hoặc requestSubmit). Chỉ Personal gọi API. Các ghi nhận kiểm tra và contract cho cả hai tab bên dưới thuộc phiên triển khai ban đầu.

Hỗ trợ deep link /waitlist?tab=business để mở sẵn Business. Không có tab hoặc giá trị không hợp lệ mở Personal. Chuyển tab cập nhật query string, giữ các param khác và đồng bộ khi Back/Forward; dữ liệu form vẫn được giữ trong phiên.

- Route lazy /waitlist; card desktop 1000×540 và layout một cột trên mobile.
- Shadcn Tabs, Card, Field, Input, Button, Alert, Spinner; một form và một success component dùng chung theo cấu hình Personal/Business.
- Reuse logo wordmark và video sẵn có. Check SVG lấy từ cache Figma; poster trích từ video local.
- Hai video luân phiên, chỉ crossfade sau khi frame đầu của video tiếp theo sẵn sàng; video đang hiển thị giữ opacity đầy đủ ở lớp dưới. Không remount background khi đổi tab/submit.
- Pause/resume theo visibility, dùng poster cho reduced motion, có fallback requestAnimationFrame khi thiếu requestVideoFrameCallback.
- Hero có Join Waitlist dạng outline cạnh Launch App, điều hướng bằng react-router Link.

## API

POST {VITE_API_BASE_URL}/api/platform-whitelist/register, Content-Type application/json, body chính xác { email } cho Personal. Staging gọi https://api.eldora.dev/api/platform-whitelist/register. Business đang disabled, không gọi API. Trim email, kiểm tra format, xử lý lỗi HTTP/network/timeout, chống submit lặp, abort khi rời route.

Business name được validate và giữ trong state UI/success. Contract hiện tại không có field lưu businessName hoặc phân loại personal/business. Nội dung success Business theo Figma; chưa xác minh live khả năng gửi email confirmation của backend. Không sử dụng endpoint early-access cũ.

CI production/staging đã cấu hình VITE_API_BASE_URL. Không thay đổi cấu hình deploy hoặc gửi đăng ký thật trong kiểm thử.

## Kiểm tra

- npm run build: pass. Có hai cảnh báo đường dẫn font local đã tồn tại trước thay đổi (AbhayaLibre và DM Sans); màn hình mới dùng Geist được tải qua font link hiện có, bổ sung weight 400.
- npm run lint và git diff --check: pass.
- Kiểm tra Chromium: bốn trạng thái đối chiếu ảnh Figma đã cache, card đúng 1000×540; responsive tại 320/375/390/768/1024/1440px không tràn ngang.
- Forms/API được kiểm tra bằng mocked responses: email/name invalid, trim, pending, chống submit lặp, lỗi server/network/duplicate, HTTP thành công nhưng success false, HTTP 204, retry, response về khi đã đổi tab, bảo toàn draft và success, CTA qua lại.
- Kiểm tra cuối bổ sung: email có domain không hợp lệ, timeout/retry, abort khi rời route, keyboard tabs, reduced-motion pause/resume và fallback thiếu requestVideoFrameCallback.
- Video chạy thực 47 giây, 3 handoff, 2350 sample, không có sample thiếu lớp video đã sẵn sàng; không remount khi đổi tab hoặc submit. Visibility pause/resume pass. Chưa chạy trên thiết bị Safari/iOS thật.
- Hero desktop/mobile: hai CTA cùng hàng, Join Waitlist tới đúng route, refresh trực tiếp route hoạt động.
- Không nâng phiên bản package đã có trong lockfile; chỉ bổ sung dependency Radix Tabs/Label cần thiết.
- Không gọi Figma MCP lại trong lượt triển khai.

Ảnh và log kiểm tra của lượt triển khai nằm tại /tmp/eldora-waitlist-validation trên máy làm việc; screenshot/context thiết kế bền vững nằm trong thư mục figma cạnh plan.
