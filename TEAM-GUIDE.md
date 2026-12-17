# Hướng Dẫn Sử Dụng Stagecraft Team UI Vault (Bản Trực Quan Cho Cả Team)

Tài liệu này dành cho toàn bộ thành viên trong team (Frontend, Fullstack, Product, Founder).
**Nguyên tắc vàng:** Bạn **không cần nhớ bất kỳ mã style, tên layout hay lệnh kỹ thuật nào** — cứ nói tiếng Việt tự nhiên trong Antigravity / Cursor / Claude Code, hệ thống tự làm toàn bộ phần tra cứu DB và giữ nhất quán phía sau.

> **Link Docs & Bản đồ trực tuyến (Cloudflare Workers):**
> - Trang Docs 3 cột: https://stagecraft.vietdoan.workers.dev/
> - Bản đồ tương tác Floorplan × Archify (toàn màn hình + Chat mô phỏng): https://stagecraft.vietdoan.workers.dev/floorplan
> - Build lại gói Cloudflare cục bộ: `npm run build:cf`

---

## 1. Hệ thống hoạt động như thế nào?

```mermaid
flowchart LR
  U["Thành viên gõ tiếng Việt tự nhiên"] --> A["Antigravity / Cursor / Claude\n(Tự kích hoạt SKILL.md)"]
  A --> M["Stagecraft MCP Server\n(6 tools chạy ngầm)"]
  M --> DB[("SQLite FTS5\n.cache/vault.db\n458+ bản ghi")]
  M --> L["Khóa dự án\n.ui-lock.json + DESIGN.md"]
  DB <-->|"Auto-sync <80ms"| GIT["vault/custom/ (Git)\nTeam git pull / push\nKhông conflict .db"]
```

### Bên trong kho SQLite có gì sẵn?
- **22 Styles** đo thông số chuẩn (màu nền, chữ, viền `1px`, 1 accent duy nhất, font, bo góc) — hỗ trợ ghép cặp `Landing` + `App Admin` cùng một thương hiệu.
- **30 Layouts** độc lập màu sắc (**16 Landing** + **14 màn hình SaaS Admin** bắt buộc đủ 5 trạng thái `default / loading / empty / error / success`).
- **240 Blueprints** (`16` bản đặc tả sâu 1.500–3.000 chữ + `58` kỹ thuật motion/WebGL/scroll nguyên tử + `166` component `.tsx` sạch không alias).
- **166 Media Assets** (video nền, alpha cutout có sẵn nhãn vùng trống chữ `top / left / center` chống đè chữ).

---

## 2. Mở giao diện xem trước DB & tra cứu trực quan (Local)

Bất cứ lúc nào muốn **xem trước bảng màu, thử ghép Layout × Style, xem trước video nền hoặc tra cứu toàn bộ SQLite DB**, chạy đúng 1 lệnh:

```bash
cd /Users/doantran/dev/personal/stagecraft
npm run ui
```

Mở trình duyệt tại **`http://127.0.0.1:4321`** (khởi động trong `<40ms`, đọc **trực tiếp** từ `.cache/vault.db`, tự cập nhật ngay khi team nạp mẫu mới):
- **Tab Hướng dẫn Team:** Sơ đồ luồng, mẫu câu copy nhanh, config MCP 1-click.
- **Tab Styles Preview:** Xem trước thẻ UI thật theo đúng bảng màu & bo góc của từng Style.
- **Tab Layouts × Styles:** Chọn 1 Style bất kỳ để xem khung wireframe của toàn bộ 30 Layout đổi màu trực tiếp + bấm **Ghép Spec Live**.
- **Tab Media Video:** Rê chuột xem trước trực tiếp 166 video nền + vùng trống đặt chữ.
- **Tab Tra cứu FTS5:** Gõ từ khóa tìm tức thì trong 458+ bản ghi.

---

## 3. Cài đặt 1 lần cho thành viên mới (2 phút)

1. Clone repo `stagecraft` về máy (cần Node.js 22+/24).
2. Dán đoạn sau vào file MCP config của IDE (Antigravity: `~/.gemini/config/mcp_config.json`, Cursor/Claude Code tương tự):

```json
{
  "mcpServers": {
    "stagecraft": {
      "disabled": false,
      "command": "node",
      "args": ["/DUONG_DAN_MAY_BAN/stagecraft/bin/stagecraft.mjs", "mcp"],
      "env": { "NODE_NO_WARNINGS": "1" }
    }
  }
}
```
*(Nếu dùng `fnm` / `nvm` trên macOS, nên điền đường dẫn đầy đủ của `which node`, vd `/Users/<ten>/.local/share/fnm/aliases/default/bin/node`.)*

3. Link skill toàn cục (Antigravity):
```bash
ln -s /DUONG_DAN_MAY_BAN/stagecraft ~/.gemini/config/skills/stagecraft
```

---

## 4. Năm tình huống dùng hằng ngày (Chỉ cần gõ tự nhiên)

| Tình huống | Bạn gõ gì vào khung chat? | AI + MCP tự làm gì ở hậu trường? |
|---|---|---|
| **1. Dự án mới tinh** | *"Mình làm SaaS quản lý kho cho SME, tư vấn 3 hướng giao diện rồi làm giúp mình landing page trước."* | Tra 22 Styles → đưa 3 lựa chọn bằng lời dễ hiểu → khóa `.ui-lock.json` + `DESIGN.md` → ghép Layout + video hợp tone. |
| **2. Viết lại Landing có sẵn** | *"Đọc landing page hiện tại của repo này. Giữ nguyên nội dung sản phẩm, bảng giá và các link thật, thiết kế lại toàn bộ giao diện & chuyển động theo hướng tối hiện đại, chụp ảnh kiểm tra rồi báo tôi."* | Đọc nội dung thật → áp 1 kỹ thuật motion chủ đạo + 2 chuyển động phụ → rà lỗi bo góc & overflow. |
| **3. Dọn AI Slop cho Admin (đi 2 nhịp)** | **Nhịp 1:** *"Phần admin đang bị AI slop. Khóa chuẩn sáng gọn kiểu Stripe/Attio, làm lại trước khung Sidebar/Header chung và trang Quản lý đơn hàng (giữ nguyên API/state cũ, đủ 5 trạng thái loading/empty/error) để tôi duyệt."*<br>**Nhịp 2:** *"Chuẩn này ngon rồi, áp sang các trang Khách hàng, Hóa đơn, Cài đặt giúp tôi."* | Khóa bảng kẻ chỉ `1px`, bỏ 4 thẻ KPI rỗng & gradient tím, đưa bảng tác vụ lên đầu, mọi trang sau đồng nhất 100%. |
| **4. Thấy web bên ngoài đẹp → Lưu cho team** | *"Web `https://polar.sh` này nhìn gọn đẹp quá, học bảng màu và bố cục của nó lưu lại cho mấy dự án sau xài nhé."* | Playwright trích computed color, font, bo góc, khung section → lưu vào `vault/custom/` → index SQLite tức thì. |
| **5. Code xong component ngon → Cất vào kho** | *"Bảng giá vừa làm trong `PricingSection.tsx` ổn rồi, kiểm tra sạch lỗi rồi lưu vào kho team để tái sử dụng."* | Quét anti-slop (`count-finish.mjs`) → lưu component + khung layout vào `vault/custom/`. |

---

## 5. Cách cả team bồi đắp thư viện qua Git (Không bao giờ conflict `.db`)

```mermaid
flowchart LR
  D1["Dev A lưu mẫu mới\n(từ URL / code / prompt)"] --> F["Tự ghi JSON/MD sạch vào\nvault/custom/"]
  F --> P["git commit & git push"]
  P --> D2["Dev B chạy git pull"]
  D2 --> S["Mở Antigravity / npm run ui\n.cache/vault.db tự sync <80ms"]
```

File `.cache/vault.db` nằm trong `.gitignore` nên mỗi máy tự tái tạo tức thì từ `vault/` + `vault/custom/`.
