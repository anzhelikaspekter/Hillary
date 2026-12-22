**English** | [Українська](README.ua.md)

# HiLLARY Cosmetics — Email Design System & MJML Templates

Commercial-style email architecture and responsive HTML/MJML markup for **HiLLARY Cosmetics**. The repository includes reusable MJML components, a custom CommonJS build script that preserves the directory tree, and compiled HTML templates in `dist/` ready for direct inspection or ESP import.

> Note: This is a portfolio case study built on the HiLLARY Cosmetics brand context to demonstrate production-grade email engineering, responsive layout systems, and eSputnik-ready markup.

## Interactive Figma Prototypes & Flows

Figma links are split into **interactive prototypes per flow** (rather than a single static board) so each scenario can be reviewed end-to-end:

| Flow | Interactive Prototype (Figma) | MJML Source | Compiled HTML | Scope |
| :--- | :--- | :--- | :--- | :--- |
| `Welcome` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=16-2059&viewport=-482%2C237%2C0.16&t=NZuRckp00jMSRhqH-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=16%3A2059&show-proto-sidebar=1&page-id=0%3A1) | `dsrc/flows/01-welcome/` | `dist/flows/01-welcome/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-3.html) | Onboarding series & `WELCOME10` offer |
| `Nurture` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=19-40&viewport=25%2C209%2C0.16&t=qtiCQmvBHG0hr3RQ-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=19%3A40&show-proto-sidebar=1&page-id=16%3A2658) | `src/flows/02-nurture/` | `dist/flows/02-nurture/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-3.html) · [#4](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-4.html) | Educational sequence & care selection |
| `Browse Abandonment` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=43-749&viewport=383%2C61%2C0.28&t=1ZWHc5swLrorbzoi-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=43%3A749&show-proto-sidebar=1&page-id=16%3A2662) | `src/flows/03-browse-abandonment/` | `dist/flows/03-browse-abandonment/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/03-browse-abandonment/browse-abandonment-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/03-browse-abandonment/browse-abandonment-2.html) | Viewed-item reminders & ingredient context |
| `Abandoned Cart` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=43-284&viewport=359%2C25%2C0.3&t=IBMsMRJV3NMf4fpE-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=43%3A284&show-proto-sidebar=1&page-id=16%3A2663) | `src/flows/04-abandoned-cart/` | `dist/flows/04-abandoned-cart/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/04-abandoned-cart/abandoned-cart-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/04-abandoned-cart/abandoned-cart-2.html) | Cart recovery & delivery/payment details |
| `Post-purchase` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=24-1743&viewport=263%2C61%2C0.4&t=Kw1GocL9wDmtmggK-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=24%3A1743&show-proto-sidebar=1&page-id=16%3A2659) | `src/flows/05-post-purchase/` | `dist/flows/05-post-purchase/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/05-post-purchase/post-purchase-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/05-post-purchase/post-purchase-2.html) | Usage guidance & review requests |
| `Cross-sell` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=33-545&viewport=332%2C25%2C0.33&t=lmrHKUPRpF3f6vVB-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=33%3A545&show-proto-sidebar=1&page-id=16%3A2660) | `src/flows/06-cross-sell/` | `dist/flows/06-cross-sell/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/06-cross-sell/cross-sell-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/06-cross-sell/cross-sell-2.html) | Complementary product pairings |
| `Replenishment` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=41-1734&viewport=164%2C25%2C0.5&t=4aGwBjjk3YV1qz5M-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=41%3A1734&show-proto-sidebar=1&page-id=16%3A2664) | `src/flows/07-replenishment/` | `dist/flows/07-replenishment/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/07-replenishment/replenishment-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/07-replenishment/replenishment-2.html) | Refill reminders for core SKUs |
| `Win-back` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=38-22&viewport=173%2C69%2C0.33&t=l26VVpTcAwZhlGEc-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=38%3A22&show-proto-sidebar=1&page-id=16%3A2661) | `src/flows/08-win-back/` | `dist/flows/08-win-back/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-backt-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-back-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-back-3.html) | Re-engagement, bestsellers & `BACK15` offer |

## Tech Stack & Design System

- **Markup:** MJML + table-based HTML with Outlook-safe fallbacks and inline styles (`<mj-style inline="inline">`) where ESP import stability matters.
- **Typography:** System-safe stack (`Arial, Helvetica, sans-serif` / `Helvetica, Arial, sans-serif`) with `400` regular across body/headings and `700` bold on primary buttons.
- **Responsive Breakpoints:** `480px` MJML breakpoint with mobile checks down to `320px` (fluid images, full-width CTAs, adjusted heading scale `h1`–`h4`, and section spacing via `block-box` / mobile overrides).
- **Shared Components:** `head.mjml`, `header.mjml`, `footer.mjml`, and reusable button/card patterns included via `<mj-include>`.

## UTM & eSputnik Readiness

- Templates are structured with eSputnik workflows in mind (safe inline styles, client auto-link resets, dynamic/personalization placeholders).
- Block-level `utm_content` tags (and `utm_term` where applicable) are placed on key CTAs so clicks remain distinguishable across sections.
- Base campaign parameters (`utm_source`, `utm_medium`, `utm_campaign`) are designed to be handled on the ESP side at launch rather than hardcoded across every clone.

## Project Structure

```text
├── assets/               # Product photography, banners, and brand assets
├── src/
│   ├── components/       # Shared MJML partials (head, header, footer, buttons)
│   ├── campaigns/        # Promotional campaign templates
│   └── flows/            # Triggered flows (01-welcome .. 08-win-back)
├── dist/                 # Compiled HTML output (committed for direct preview)
├── build.cjs             # CommonJS build script (creates nested dirs & compiles)
├── package.json
└── package-lock.json
```

## Local Setup & Build

[Rap](https://github.com/anzhelikaspekter/Hillary) | [Full Case](https://t.me/c/3196956298/158/159)

Install dependencies:

```bash
npm install
```

Compile all MJML templates from `src/campaigns/` and `src/flows/` into `dist/` (excluding `src/components/` from standalone output):

```bash
npm run build
```
