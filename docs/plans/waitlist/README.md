# Plan /waitlist — đã được duyệt và triển khai

Ngày: 2026-12-18 (Asia/Ho_Chi_Minh). Nội dung bên dưới là plan ban đầu và design cache. User đã duyệt triển khai, bổ sung API POST {VITE_API_BASE_URL}/platform-whitelist/register với payload { email }, và yêu cầu nút Join Waitlist cạnh Launch App ở Hero. Cả hai tab dùng đúng payload email-only; businessName chỉ nằm trong UI và state thành công, chưa có contract lưu tên/phân loại doanh nghiệp. Kết quả triển khai và kiểm tra nằm trong IMPLEMENTATION.md.

## Nguồn thiết kế đã kiểm tra qua MCP

File: https://www.figma.com/design/OzKYKi9XTN61nVX4dBHOrB/Eldora-v4-Landing-page

| Trạng thái | Node | Screenshot local | Context local |
| --- | --- | --- | --- |
| Personal form | 169:2700 | figma/personal-form.png | figma/personal-form.tsx.txt |
| Business form | 169:3841 | figma/business-form.png | figma/business-form.tsx.txt |
| Personal success | 169:2756 | figma/personal-success.png | figma/personal-success.tsx.txt |
| Business success | 169:3918 | figma/business-success.png | figma/business-success.tsx.txt |

Cả 4 node đã lấy get_design_context kèm ảnh, lấy screenshot riêng và xem trực tiếp. Context đầy đủ và ghi chú token/component nằm trong figma/*.notes.txt. Không cần truy cập Figma MCP lại khi triển khai theo plan này. Các URL asset trong bản context là dữ liệu tham khảo đã cache, không được dùng làm URL runtime.

## Kiểm tra code hiện tại

- React 19, TypeScript, Vite 7, react-router 7, Tailwind 4; npm/package-lock.json.
- App.tsx dùng BrowserRouter và lazy route + Suspense/RouteLoading. Thêm /waitlist theo cùng pattern.
- Nginx đã có SPA fallback, hỗ trợ refresh trực tiếp route.
- Shadcn: new-york, Radix, lucide, alias @/components/ui, cn tại @/lib/utils.
- Có sẵn Button và Input; chưa có Tabs, Field, Card, Alert, Spinner.
- components.json đang trỏ tailwind.css tới src/index.css không tồn tại; CSS thực tế là src/styles/index.css. Sửa đúng đường dẫn này trước khi dùng CLI add, giữ preset hiện tại.
- index.html đã tải Geist 500/600; bổ sung 400 cho body thiết kế. Token/color scope trong .waitlist-page để các trang khác giữ theme hiện có.
- Logo wordmark sẵn tại src/assets/imgs/logo-app.svg (123×19, navy); ưu tiên reuse theo yêu cầu. Cache thêm logo Figma gốc 100×15.4472 tại figma/logo-reference.svg để đối chiếu. Các logo khác là symbol, không dùng thay wordmark.
- Check asset chính xác đã tải tại figma/check-line.svg, root 33.6×33.6; khi triển khai đưa vào src/assets phù hợp, không tham chiếu docs từ runtime.
- EarlyAccessModal.tsx đã POST `${VITE_API_BASE_URL}/api/early-access/submit`, payload email { email }, response kiểm tra HTTP ok và success/message. Chưa thấy contract Business, type/company fields, hoặc bằng chứng backend gửi email xác nhận Business.
- Discover the app dùng https://app.eldora.do/ theo các CTA hiện tại, tương thích thay origin theo môi trường trong vite.config.ts. Legal links reuse /eldora#terms và /eldora#policy.

## Kiểm tra video nền

- src/assets/videos/bg_wl.mp4 đã có, khoảng 1.3 MB, 720×1280, H.264, 60 fps. Video track 15.2 giây, container 15.209 giây, có audio HE AAC v2.
- Đã trích và xem figma/video-first.png và figma/video-last.png. Hình đầu/cuối khác nhau rõ, nên thuộc tính loop đơn thuần chưa đủ để có chuyển cảnh liền mạch.
- Dùng nền fixed phủ viewport, object-fit: cover, object-position: center, muted, playsInline, preload. Desktop sẽ crop nhiều do source dọc; đối chiếu framing trên desktop/mobile.
- Đề xuất hai video cùng source chồng nhau và preload. Bắt đầu phát video tiếp theo trước điểm kết thúc khoảng 300–400 ms, crossfade opacity sau khi frame mới sẵn sàng; sau handoff mới pause/reset video đã ẩn. Không đợi ended rồi seek/play và không remount background khi đổi tab hoặc submit.
- Canh handoff theo thời gian video thực (ưu tiên requestVideoFrameCallback, có fallback), tránh timer cố định tích lũy lệch. Giữ lớp hiện tại khi lớp tiếp chưa sẵn sàng, không lộ frame đen. Có cleanup, pause khi tab browser ẩn và poster khi video chưa tải/lỗi hoặc prefers-reduced-motion.
- Cần kiểm thử thực tế nhiều chu kỳ trên browser, đặc biệt mobile Safari; ảnh đầu/cuối chỉ chứng minh discontinuity của source, chưa đo playback browser.

## Thông số chung từ Figma

- Card desktop 1000×540, trắng, radius 32, padding 40, hai cột cách nhau 60.
- Panel trái 388×460, nền #F5F7FA, radius 24, padding 24. Logo và tabs cùng hàng trên; tiêu đề cách hàng này 24; mô tả neo dưới.
- Cột phải form rộng 472, form phía trên, legal phía dưới. Personal success group rộng 447; Business success group rộng 472. Success căn giữa theo chiều dọc, nội dung căn trái.
- Geist: title 64/68, weight 600, tracking -1.6; success title 40/46, weight 600, tracking -0.8; body/input 17/28 weight 400; label/legal 13/20; tabs 14/20 weight 500; button 16/24 weight 600.
- Heading #001333; secondary #4B566A; muted #5E6B80; primary #2F5FE8; border #1E222914; secondary button #EEF1F6; success #00894E.
- Tabs pill background #1E22290A, padding 4; active trắng; trigger cao 40, padding ngang 16.
- Field viền 1 px, radius 12, padding 16 ngang/12 dọc, label + input trong cùng control wrapper; chiều cao tự nhiên khoảng 74. Khoảng cách giữa field/CTA 16.
- Button full width, cao 48, pill. Legal 13/20 dưới form, Terms of Use và Privacy Policy gạch chân.
- Success circle 48, check 33.6; gap giữa circle/title/body/actions 24, hai CTA Personal cách 12. Figma check padding và root icon có thể vượt content box; đối chiếu geometry với ảnh, không copy padding máy móc gây méo icon.

## Nội dung và hành vi theo tab

Giữ nguyên chữ Whitelist trong UI như thiết kế, route vẫn là /waitlist. Personal là tab mặc định.

### Personal

- Title xuống hai dòng: “Join the” / “Whitelist”.
- Mô tả: “Get your Virtual Account first in January.”
- Field “Email address”, placeholder “you@domain.com”.
- Submit “Continue”.
- Success title “You’re on the whitelist.”
- Body “We’ve reserved your early-access spot for {email}”. Email lấy từ lần submit đã thành công, không hardcode email mẫu.
- Primary “Discover the app” mở app URL hiện có.
- Secondary “Also register a Business” chọn tab Business; prefill email khi Business chưa có email, không xóa dữ liệu Business đã nhập.

### Business

- Title ba dòng: “Join the” / “Business” / “Whitelist”.
- Mô tả: “Tell us about your company.” / “Be the first 20 companies on Eldora and keep the Founder offer.”
- Hai field: Email address và Business name. Ví dụ Figma j.samson@acme.labs. / Acme Labs là dữ liệu mẫu, không prefill cố định; dùng placeholder hợp lệ.
- Submit “Join Business Whitelist”.
- Success title dùng chung “You’re on the whitelist.”
- Body “We’ve added {businessName} to the Eldora Business whitelist and sent a confirmation to {email}.” Chỉ dùng khẳng định gửi email khi backend thực sự hỗ trợ.
- CTA “Also join the Virtual Account Whitelist” chọn tab Personal; giữ dữ liệu và trạng thái đã có.

Legal cho cả hai form: “By joining the whitelist you agree to the Terms of Use and acknowledge our Privacy Policy.” Success không có legal footer.

## Cấu trúc triển khai đề xuất

1. WaitlistPage lazy route quản lý selected tab và dữ liệu/trạng thái riêng của từng tab.
2. WaitlistBackground quản lý video độc lập, không bị remount do state form.
3. Một WaitlistCard/layout dùng chung, một WaitlistForm dùng chung, một WaitlistSuccess dùng chung. Truyền config personal/business và dữ liệu; chỉ render field Business name theo variant. Không tạo hai page/form/success gần giống nhau.
4. Config chứa title, mô tả, CTA và success copy. State mỗi tab gồm draft, submitting/error, submitted data; đổi tab không làm mất draft hoặc hiển thị nhầm kết quả request từ tab khác.
5. Một helper/hook submit có typed payload và trạng thái pending/error/success; tái sử dụng API email hiện có khi contract phù hợp. Tránh mở rộng refactor modal cũ ngoài nhu cầu.

## Shadcn và styling

- Reuse Button, Input, cn; thêm @shadcn/tabs, field, card; Alert/Spinner nếu cần cho error/pending.
- Tabs/TabsList/TabsTrigger/TabsContent đúng composition và keyboard navigation. Hai tab gọi cùng component form/success, không nhân đôi logic.
- FieldGroup/Field/FieldLabel/FieldError; aria-invalid/data-invalid, label liên kết input. Không đưa thêm form library chỉ vì hai field; dùng state/validation nhẹ.
- Card composition và các variant component để khớp bố cục; CSS/token chỉ scope route. Không reset global primary/radius/font của các trang khác.
- Shadcn CLI info và docs tabs/field/card đã đọc từ nguồn chính thức trong lượt planning; giữ base Radix/new-york, không init preset lại hay overwrite component hiện có.
- Desktop bám kích thước card Figma. Dưới breakpoint phù hợp (~960px), chuyển một cột, title thu nhỏ, giữ tabs/labels/CTA; card co giãn theo nội dung, không cố định height làm cắt form trên mobile/keyboard. Mobile là đề xuất vì 4 node được cung cấp đều là desktop.

## Phần API cần chốt khi review

Đề xuất reuse endpoint Personal hiện có nếu đây cũng là whitelist Virtual Account. Business cần endpoint và payload chính thức (email + businessName + phân loại nếu backend yêu cầu), quy tắc đăng ký trùng và khả năng gửi confirmation email. Không suy diễn rằng endpoint hiện có lưu được Business name hoặc phân biệt hai whitelist.

Có thể triển khai UI, validation và adapter trước; kiểm thử success bằng mocked responses. Khi chưa có contract Business, cần ghi rõ phần kết nối thực tế còn thiếu và không cho production hiển thị đăng ký thành công giả. User duyệt plan có thể chọn phạm vi UI trước hoặc cung cấp contract để nối cả hai.

## Kiểm tra khi triển khai

- So sánh cả 4 trạng thái với PNG cache local ở card width 1000; xác minh logo/check đúng slot và tỷ lệ, font weight 400/500/600, màu, spacing, wrapping.
- Personal email trống/sai, Business name rỗng/chỉ khoảng trắng, pending chống submit lặp, lỗi HTTP/network, retry, email dài/tên công ty dài.
- Đổi tab trước/sau submit, request trả về khi đã đổi tab, CTA qua lại, bảo toàn draft và thông tin success theo từng variant.
- Keyboard tabs, focus ring, Enter submit, labels, thông báo lỗi/success cho screen reader.
- Desktop 1440/1024, tablet 768, mobile 390/375; viewport thấp và bàn phím mobile.
- Video chạy ít nhất 3 vòng trên desktop và kiểm tra mobile Safari/Chromium khi có sẵn; handoff không flash đen/đứng hình, video không restart khi đổi tab hoặc đổi form sang success; thử tab visibility và reduced motion.
- Direct load/refresh /waitlist; legal/app links đúng môi trường. Kiểm tra route cũ cơ bản sau khi bổ sung route.
- npm run build, npm run lint; phân biệt lỗi pre-existing nếu có. Không gửi email thử thật lên production trong verification mặc định.

## File dự kiến thay đổi sau khi được duyệt

- src/App.tsx: route lazy.
- src/pages/WaitlistPage/: page, config và các component nội bộ vừa đủ cho reuse.
- src/styles/index.css: scoped route tokens/styles (hoặc route CSS theo convention, giữ token chung tại stylesheet hiện có).
- src/lib/ hoặc src/hooks/: submit adapter/hook khi contract được chốt.
- src/components/ui/: component shadcn còn thiếu.
- src/assets/: check asset/poster phù hợp; reuse logo/video hiện có.
- index.html: thêm Geist 400 vào request font hiện tại.
- components.json: sửa tailwind.css về stylesheet thực tế.
- package.json/package-lock.json: chỉ dependency cần cho shadcn components thực sự dùng.

## Lượt tiếp theo

Khi user nói triển khai, đọc README này và screenshot/context local rồi làm theo phạm vi đã duyệt. Không gọi lại Figma MCP cho 4 node trên. Chỉ hỏi thông tin backend thực sự còn thiếu nếu triển khai có bao gồm kết nối API và không có contract trong phản hồi review.
