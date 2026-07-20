# cli-template

Template CLI tool bằng **TypeScript + tsx** (không cần thư viện ngoài — dùng `node:util` `parseArgs`).

## Bắt đầu

```bash
pnpm install          # cài deps
pnpm dev greet --name Tung --loud   # chạy trực tiếp bằng tsx (không cần build)
```

## Các lệnh

| Lệnh | Mô tả |
|------|-------|
| `pnpm dev <args>` | Chạy CLI trực tiếp từ TS (nhanh, cho lúc dev) |
| `pnpm build`      | Compile TS → `dist/` bằng `tsc` |
| `pnpm start <args>` | Chạy bản đã build (`node dist/cli.js`) |
| `pnpm typecheck`  | Kiểm tra kiểu, không xuất file |
| `pnpm clean`      | Xoá `dist/` |

## Cài như lệnh global (để gõ `mytool` ở bất kỳ đâu)

```bash
pnpm build
pnpm link --global    # tạo lệnh "mytool" trỏ tới dist/cli.js
mytool greet --name Tung --loud
```

Gỡ: `pnpm unlink --global`

## Thêm thư viện (khi cần)

```bash
pnpm add zod          # validate input
pnpm add commander    # nếu CLI phức tạp nhiều lệnh con
pnpm add -D vitest    # test
```
