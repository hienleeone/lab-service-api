# LAB Service — Cloud API Gateway (Zero-Secret Architecture)

Thư mục này chứa bản đóng gói backend API độc lập để triển khai lên **Render Free** (Node Web Service) hoặc **Vercel** (tách biệt hoàn toàn khỏi Web bán hàng / PayOS).

## 1. Biến môi trường cần cấu hình trên Render / Vercel (tuyệt đối KHÔNG push file .env lên GitHub)
- `TURSO_CONNECTION_URL`
- `TURSO_AUTH_TOKEN`
- `ENCRYPTION_MASTER_KEY` (bắt buộc giống bản hiện tại để giải mã 2FA/session trong Turso)
- `CLERK_SECRET_KEY` & `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `MONGODB_URI` (và `MONGODB_DIRECT_URI` nếu dùng fallback không qua SRV)
- `DISCORD_BOT_TOKEN`, `DISCORD_CLIENT_ID`, `DISCORD_GUILD_ID`
- `FOUNDER_USER_ID`, `WEBSITE_URL`
- `LAB_ALLOWED_ORIGINS` (tùy chọn, VD: `https://panel.unimc.vn`)
- *(Lưu ý: KHÔNG thêm `PAYOS_*` / `ANTICHEAT_*` vào project này!)*

## 2A. Triển khai lên Render Free (Khuyên dùng)
Đẩy thư mục `vercel-api` lên 1 GitHub Private Repo riêng rồi tạo **Web Service** trên Render:
- **Region**: `Singapore`
- **Build Command**: `npm install`
- **Start Command**: `npm start` (chạy `node server.js`)

## 2B. Triển khai lên Vercel (nếu dùng lại Vercel)
```bash
cd vercel-api
npx vercel --prod
```

## 3. Đóng gói bản cài đặt LAB Service Desktop KHÔNG CHỨA SECRET cho nhân viên
```powershell
$env:LAB_CLOUD_API_URL = "https://api.unimc.vn"
npm run build:app
```
Khi có `LAB_CLOUD_API_URL`, hook `after-pack.cjs` sẽ tự động **xóa sạch toàn bộ DB/Bot Secret** khỏi gói cài đặt và chỉ giữ lại duy nhất `LAB_REMOTE_API_URL`.
