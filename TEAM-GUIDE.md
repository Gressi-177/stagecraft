# Hướng Dẫn Sử Dụng Stagecraft v7.0 Team UI Vault (Bản Trực Quan Cho Cả Team)

Tài liệu này dành cho toàn bộ thành viên trong team (Frontend, Fullstack, Product, Founder).
**Nguyên tắc vàng:** Bạn **không cần nhớ bất kỳ mã style, tên layout hay lệnh kỹ thuật nào** — cứ nói tiếng Việt tự nhiên trong Antigravity / Cursor / Claude Code / Codex, hệ thống tự làm toàn bộ phần tra cứu DB, biên dịch CSS token và giữ nhất quán phía sau.

> **Trang Docs, Bản đồ Kiến trúc & Live Playground trực tuyến (1 trang duy nhất):**
> - https://stagecraft.vietdoan.workers.dev/
> - **Remote Streamable HTTP MCP (0 cài đặt, gắn trong 5 giây):** `https://stagecraft.vietdoan.workers.dev/mcp`
> - Build lại gói Cloudflare cục bộ: `npm run build:cf`

---

## 1. Hệ thống v7.0 hoạt động như thế nào?

```mermaid
flowchart LR
  U["Thành viên gõ tiếng Việt tự nhiên"] --> A["Antigravity / Cursor / Claude / Codex\n(Tự kích hoạt SKILL.md)"]
  A --> M["8-Tool MCP Server\nLocal stdio + Remote /mcp"]
  M --> DB[("SQLite FTS5\n.cache/vault.db\n458+ bản ghi")]
  M --> L["Project Lock\n.ui-lock.json + DESIGN.md"]
  L --> TC["Token Compiler\nTailwind v4 · shadcn · DTCG"]
  DB <-->|"Auto-sync <80ms"| GIT["vault/custom/ (Git)\nTeam git pull / push\nKhông conflict .db"]
```

### Bên trong kho SQLite có gì sẵn?
- **22 Styles** đo thông số chuẩn (màu nền, chữ, viền `1px`, 1 accent duy nhất, font, bo góc) — hỗ trợ ghép cặp `Landing` + `App Admin` cùng một thương hiệu và đo sẵn tương phản **WCAG 2.1 AA**.
- **30 Layouts** độc lập màu sắc (**16 Landing** + **14 màn hình SaaS Admin** bắt buộc đủ 5 trạng thái `default / loading / empty / error / success`).
- **6 Multi-Screen Product Flows:** Kiến trúc trọn bộ 4–6 route SaaS đồng bộ (`/` -> `/login` -> `/onboarding` -> `/app/*`) dùng chung Sidebar & `Cmd+K`.
- **240 Blueprints** (`16` bản đặc tả sâu 1.500–3.000 chữ + `58` kỹ thuật motion/WebGL/scroll nguyên tử + `166` component `.tsx` sạch không alias).
- **166 Media Assets** (video nền, alpha cutout có sẵn nhãn vùng trống chữ `top / left / center` chống đè chữ).

---

## 2. Mở giao diện xem trước DB & Live Playground

Bất cứ lúc nào muốn **phối thử 22 Styles × 30 Layouts × 6 Product Flows**, bấm xem đủ **5 trạng thái dữ liệu**, xuất thẳng **Tailwind v4 `@theme` / `shadcn globals.css` / W3C DTCG JSON** hoặc tra cứu toàn bộ 458+ mục:
- **Online ngay lập tức:** https://stagecraft.vietdoan.workers.dev/#bang-tra-cuu
- **Hoặc chạy Local (đọc trực tiếp `.cache/vault.db` + mở `/mcp` cục bộ):**

```bash
cd /path/to/stagecraft
npm run docs
```

Mở trình duyệt tại **`http://127.0.0.1:4321`** (khởi động `<40ms`).

---

## 3. Cài đặt siêu tốc cho thành viên mới

### Cách 1: 5 giây không cần clone (Remote Cloud MCP)
Gắn thẳng URL `https://stagecraft.vietdoan.workers.dev/mcp` vào IDE:
- **Claude Code:**
  ```bash
  claude mcp add --transport http stagecraft https://stagecraft.vietdoan.workers.dev/mcp
  ```
- **Antigravity (`~/.gemini/config/mcp_config.json`) / Cursor (`~/.cursor/mcp.json`):**
  ```json
  {
    "mcpServers": {
      "stagecraft": {
        "url": "https://stagecraft.vietdoan.workers.dev/mcp",
        "serverUrl": "https://stagecraft.vietdoan.workers.dev/mcp"
      }
    }
  }
  ```

### Cách 2: 1 lệnh cài Local tự động (Full ghi file `.ui-lock.json` & 4-Channel Harvester)
Cần **Node.js 22.5+ hoặc 24**:

```bash
git clone https://github.com/Gressi-177/stagecraft.git
cd stagecraft
node bin/stagecraft.mjs init
```

Lệnh `stagecraft init` tự dò Antigravity, Cursor, Claude Code, Codex, ghép an toàn entry `stagecraft` (giữ nguyên mọi MCP server cũ) và tự tạo symlink `SKILL.md`.

---

## 4. Sáu tình huống dùng hằng ngày (Chỉ cần gõ tự nhiên)

| Tình huống | Bạn gõ gì vào khung chat? | AI + 8-Tool MCP tự làm gì ở hậu trường? |
|---|---|---|
| **1. Dự án SaaS mới trọn bộ** | *"Mình làm SaaS quản lý khách hàng B2B, tư vấn 3 hướng giao diện rồi dựng kiến trúc trọn bộ từ Landing, Login, Onboarding tới trang CRM & Billing."* | Tra 22 Styles -> khóa `.ui-lock.json` -> gọi `compile_design_tokens` xuất `Tailwind v4 / shadcn` -> gọi `compose_product_flow` sinh 6 route đồng bộ. |
| **2. Viết lại Landing có sẵn** | *"Đọc landing page hiện tại của repo này. Giữ nguyên nội dung sản phẩm, bảng giá và link thật, thiết kế lại giao diện & chuyển động sắc nét."* | Đọc copy thật -> áp 1 motion chủ đạo + 2 chuyển động phụ -> chạy Anti-Slop Gate v2 kiểm tra tương phản WCAG & overflow. |
| **3. Repo cũ có sẵn màu trong `globals.css`** | *"Hút bộ màu thương hiệu từ `src/app/globals.css` hiện tại vào kho và khóa luôn cho dự án, sau đó làm lại trang Admin sạch sẽ."* | Chạy **Kênh 4 (`harvest css`)** bóc màu Hex/HSL -> khóa vào `.ui-lock.json` -> giữ nguyên màu brand cũ, nâng cấp toàn bộ Layout & 5 trạng thái. |
| **4. Dọn AI Slop cho Admin (đi 2 nhịp)** | **Nhịp 1:** *"Dọn AI slop trang Admin: khóa chuẩn sáng gọn kiểu Stripe/Attio, làm lại Sidebar + trang Đơn hàng đủ 5 trạng thái."*<br>**Nhịp 2:** *"Chuẩn này ngon rồi, áp sang các trang Khách hàng, Hóa đơn, Cài đặt."* | Khóa bảng kẻ chỉ `1px`, bỏ màu tím AI & card lồng card, kiểm tra WCAG AA (`>= 4.5:1`) và lệch accent lock. |
| **5. Thấy web bên ngoài đẹp -> Lưu cho team** | *"Web `https://polar.sh` đẹp quá, học bảng màu và bố cục của nó lưu lại cho cả team xài nhé."* | Playwright trích computed color, font, bo góc -> lưu `vault/custom/` -> index SQLite tức thì. |
| **6. Code xong component ngon -> Cất vào kho** | *"Bảng giá vừa làm trong `PricingSection.tsx` ổn rồi, kiểm tra sạch lỗi rồi lưu vào kho team."* | Quét Anti-Slop v2 -> lưu component + khung layout vào `vault/custom/`. |

---

## 5. Cách cả team bồi đắp thư viện qua Git (Không bao giờ conflict `.db`)

```mermaid
flowchart LR
  D1["Dev A lưu mẫu mới\n(URL / Code / MD / CSS)"] --> F["Tự ghi JSON/MD sạch vào\nvault/custom/"]
  F --> P["git commit & git push"]
  P --> D2["Dev B chạy git pull"]
  D2 --> S["Mở IDE / npm run docs\n.cache/vault.db tự sync <80ms"]
```

File `.cache/vault.db` nằm trong `.gitignore` nên mỗi máy tự tái tạo tức thì từ `vault/` + `vault/custom/`.
