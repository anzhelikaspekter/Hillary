[English](README.md) | **Українська**

# HiLLARY Cosmetics — Email Design System & MJML Templates

Комерційна архітектура email-розсилок та адаптивна HTML/MJML-верстка для бренду **HiLLARY Cosmetics**. Репозиторій містить перевикористовувані MJML-компоненти, кастомний CommonJS-скрипт збірки зі збереженням дерева каталогів і скомпільовані HTML-шаблони в `dist/`, готові до перегляду або імпорту в ESP.

> Примітка: це портфоліо-кейс на базі бренду HiLLARY Cosmetics, оформлений так, щоб показати продакшн-підхід до верстки, адаптивності та підготовки шаблонів під eSputnik.

## Інтерактивні прототипи у Figma та ланцюжки

Посилання на Figma розбиті на **окремі інтерактивні прототипи під кожну воронку** (а не один статичний фрейм), щоб сценарії можна було проходити логічно:

| Ланцюжок | Інтерактивний прототип (Figma) | Вихідники MJML | Готовий HTML | Що всередині |
| :--- | :--- | :--- | :--- | :--- |
| `Welcome` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=16-2059&viewport=-482%2C237%2C0.16&t=NZuRckp00jMSRhqH-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=16%3A2059&show-proto-sidebar=1&page-id=0%3A1) | `src/flows/01-welcome/` | `dist/flows/01-welcome/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/01-welcome/welcome-3.html) | Вітальна серія та оффер `WELCOME10` |
| `Nurture` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=19-40&viewport=25%2C209%2C0.16&t=qtiCQmvBHG0hr3RQ-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=19%3A40&show-proto-sidebar=1&page-id=16%3A2658) | `src/flows/02-nurture/` | `dist/flows/02-nurture/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-3.html) · [#4](https://anzhelikaspekter.github.io/Hillary/dist/flows/02-nurture/nurture-4.html) | Прогрівання та підбір догляду |
| `Browse Abandonment` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=43-749&viewport=383%2C61%2C0.28&t=1ZWHc5swLrorbzoi-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=43%3A749&show-proto-sidebar=1&page-id=16%3A2662) | `src/flows/03-browse-abandonment/` | `dist/flows/03-browse-abandonment/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/03-browse-abandonment/browse-abandonment-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/03-browse-abandonment/browse-abandonment-2.html) | Нагадування про переглянуте та склади |
| `Abandoned Cart` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=43-284&viewport=359%2C25%2C0.3&t=IBMsMRJV3NMf4fpE-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=43%3A284&show-proto-sidebar=1&page-id=16%3A2663) | `src/flows/04-abandoned-cart/` | `dist/flows/04-abandoned-cart/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/04-abandoned-cart/abandoned-cart-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/04-abandoned-cart/abandoned-cart-2.html) | Повернення до кошика, оплата й доставка |
| `Post-purchase` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=24-1743&viewport=263%2C61%2C0.4&t=Kw1GocL9wDmtmggK-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=24%3A1743&show-proto-sidebar=1&page-id=16%3A2659) | `src/flows/05-post-purchase/` | `dist/flows/05-post-purchase/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/05-post-purchase/post-purchase-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/05-post-purchase/post-purchase-2.html) | Поради після покупки та запит відгуку |
| `Cross-sell` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=33-545&viewport=332%2C25%2C0.33&t=lmrHKUPRpF3f6vVB-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=33%3A545&show-proto-sidebar=1&page-id=16%3A2660) | `src/flows/06-cross-sell/` | `dist/flows/06-cross-sell/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/06-cross-sell/cross-sell-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/06-cross-sell/cross-sell-2.html) | Допродажі та сумісні засоби |
| `Replenishment` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=41-1734&viewport=164%2C25%2C0.5&t=4aGwBjjk3YV1qz5M-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=41%3A1734&show-proto-sidebar=1&page-id=16%3A2664) | `src/flows/07-replenishment/` | `dist/flows/07-replenishment/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/07-replenishment/replenishment-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/07-replenishment/replenishment-2.html) | Нагадування про поповнення запасів |
| `Win-back` | [Prototype](https://www.figma.com/proto/W2NvFdWMPttG1JZDjgJolq/Hillary-Cosmetics?node-id=38-22&viewport=173%2C69%2C0.33&t=l26VVpTcAwZhlGEc-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=38%3A22&show-proto-sidebar=1&page-id=16%3A2661) | `src/flows/08-win-back/` | `dist/flows/08-win-back/`<br>[#1](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-backt-1.html) · [#2](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-back-2.html) · [#3](https://anzhelikaspekter.github.io/Hillary/dist/flows/08-win-back/win-back-3.html) | Повернення клієнтів, хіти та `BACK15` |

## Стек та дизайн-система

- **Верстка:** MJML + табличний HTML із фоллбеками для Outlook та інлайн-стилями (`<mj-style inline="inline">`) для стабільного імпорту в ESP.
- **Типографіка:** безпечний стек (`Arial, Helvetica, sans-serif` / `Helvetica, Arial, sans-serif`), `400` regular для текстів і заголовків, `700` bold для основних кнопок.
- **Адаптивність:** брейкпоінт `480px` у MJML із перевіркою до `320px` (гумові зображення, кнопки на всю ширину, адаптивна шкала `h1`–`h4` та відступи секцій через `block-box` і мобільні правила).
- **Спільні компоненти:** `head.mjml`, `header.mjml`, `footer.mjml` та базові елементи кнопок/карток, що підключаються через `<mj-include>`.

## UTM та готовність до eSputnik

- Шаблони зібрані з урахуванням роботи в eSputnik (безпечний інлайнинг, скидання авто-посилань поштовиків, плейсхолдери під персоналізацію).
- На ключових CTA зафіксовані мітки `utm_content` (та за потреби `utm_term`), щоб у звітах не змішувалися кліки з різних блоків.
- Базові параметри кампанії (`utm_source`, `utm_medium`, `utm_campaign`) розраховані на підстановку на боці ESP під час запуску.

## Структура проєкту

```text
├── assets/               # Фото продуктів, банери та графіка
├── src/
│   ├── components/       # Спільні MJML-компоненти (head, header, footer, кнопки)
│   ├── campaigns/        # Промо-розсилки
│   └── flows/            # Тригерні ланцюжки (01-welcome .. 08-win-back)
├── dist/                 # Скомпільовані HTML-листи (залиті для прямого перегляду)
├── build.cjs             # CommonJS-скрипт збірки (створює підпапки та компілює)
├── package.json
└── package-lock.json
```

## Локальний запуск і збірка

[Репозиторій](https://github.com/anzhelikaspekter/Hillary) | [Повний кейс](https://t.me/c/3196956298/158/159)

Встановлення залежностей:

```bash
npm install
```

Компіляція всіх MJML-шаблонів із `src/campaigns/` та `src/flows/` у `dist/` (без окремої компіляції `src/components/`):

```bash
npm run build
```
