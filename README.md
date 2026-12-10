# Habit – landing page

Site giới thiệu app Habit, Chính sách quyền riêng tư và Điều khoản sử dụng (VI + EN). Astro xuất HTML tĩnh, React + Motion cho phần tương tác. Không dùng dịch vụ bên ngoài, font tự host.

## Chạy

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # kiểm tra kiểu + xuất ra dist/
npm run check:site   # sau khi build: link, nội dung pháp lý, câu chữ cấm
```

## Sửa ở đâu

| Cần sửa | File |
| --- | --- |
| Email, link Google Play | `src/config.ts` |
| Chữ trên landing | `src/i18n/vi.ts`, `src/i18n/en.ts` |
| Privacy, Terms | **Sửa trong app** (`../habit`) rồi chạy `npm run sync:legal` |
| Giao diện | `src/styles/global.css` |
| Demo bấm được | `src/islands/` |

## Nội dung pháp lý

`src/content/legal.json` được sinh từ `strings.xml` (VI, EN) và ngày `LegalDocument.UPDATED` của app, không sửa tay.

- `npm run sync:legal`: lấy bản mới từ app.
- `npm run check:legal`: báo lỗi nếu site lệch với app.
- App ở chỗ khác: `HABIT_APP_DIR=/duong/dan npm run sync:legal`.

App sẽ có quảng cáo nên site không được hứa "miễn phí" hay "không quảng cáo"; `check:site` chặn các từ này (danh sách `BANNED` trong `scripts/check-site.mjs`). Khi chính sách của app bắt đầu nhắc tới quảng cáo, sửa danh sách đó.

## Deploy GitHub Pages

Site chạy ở `https://app-habit.github.io/`. Mỗi lần push lên `main`, `.github/workflows/deploy.yml` tự build và deploy.

Cài một lần: Settings › Pages › Build and deployment › Source = **GitHub Actions**. Không dùng "Deploy from a branch": khi đó GitHub chạy Jekyll trên mã nguồn Astro và build lỗi.

URL chính sách cho Play Console: `https://app-habit.github.io/privacy/`.
