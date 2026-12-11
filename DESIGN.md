# IRONVEIL — Security readiness assessment

## Visual authority

เว็บนี้เป็น static site ของแบรนด์ IRONVEIL (แบรนด์เดี่ยว ไม่ลิงก์ไปแบรนด์อื่น) ใช้ visual world: deep teal black #071012 / cyan #5fd4d0 / signal red #ff4d6d ตาม canvas design ที่อนุมัติ (Ironveil-Home) ซึ่ง port ไว้ใน `app/page.tsx` และ `app/ironveil.css`

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

Readiness scope rendered as a quiet command surface.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ target / P1; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): IBM Plex Sans Thai และ JetBrains Mono แบบ local font (`app/fonts/README.md`), ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#071012` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#0b1719` | panel (`--panel`) |
| `--color-fg` | `#e6f1f2` | ตัวอักษรหลัก (`--ink`) 16.69:1 บนพื้นหลัง |
| `--color-fg-muted` | `#a9c2c5` | ตัวอักษรรอง (`--muted`) 10.27:1 บนพื้นหลัง, 9.74:1 บน panel |
| `--color-accent` | `#5fd4d0` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#071012` | ตัวอักษรบนพื้นสีเน้น 10.82:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#1d3236` | เส้น (`--line`) |
| `--color-focus` | `#5fd4d0` | focus ring และเส้น 10.82:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | IBM Plex Sans (Latin) แล้วต่อด้วย IBM Plex Sans Thai ผ่าน `next/font/local` | โลกนี้ไม่มี serif: `--font-serif` ชี้ไปที่ `--font-sans` |
| `--font-mono` | JetBrains Mono แล้วต่อด้วย IBM Plex Sans Thai | ป้าย mono ที่มีภาษาไทยแสดงด้วย Plex Thai |

`--accent-text` `#5fd4d0` (สีเน้นเมื่อใช้เป็นตัวอักษร) 10.82:1 บนพื้นหลัง, 10.27:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: `thai-font` ถึง 2027-06-10 ตัวไทยของแบรนด์ IRONVEIL ใช้ IBM Plex Sans Thai (self-hosted ผ่าน `next/font/local`) ไม่ใช่ Noto Sans/Serif Thai ตามที่ floor กำหนด เจ้าของต้องเลือกก่อนวันหมดอายุ: เปลี่ยนเป็น Noto หรือคงฟอนต์แบรนด์ไว้
