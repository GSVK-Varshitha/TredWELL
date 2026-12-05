# Threadwell

A front-end demo storefront that sells **clothes and shoes**, in the style of Amazon and Flipkart. It is built with plain HTML, CSS and JavaScript, with no frameworks or build step.

> **Note:** This is a front-end demo. There is no real server, user accounts or payment processing. See [Going to production](#going-to-production).

## Features

- **Landing hero:** the brand name "Threadwell" in Playfair Display, with a call-to-action button.
- **Category split:** Clothing (Men, Women, Kids, All) on the left and Shoes (Men, Women, Kids, All) on the right. On mobile the two sides stack.
- **Product catalogue:** 21 sample products with search, category chips and price sorting.
- **Product details window:**
  - Quality grade (Premium, Good or Standard) and star rating
  - Material, fit and care information
  - Size selection (see [Sizes](#sizes))
  - A fit guide for the selected size (chest or bust in inches and centimetres, or foot length)
- **Size-based pricing:** each size up costs 30 rupees more than the one before it.
- **Two ways to buy:** **Add to cart** or **Buy now**.
- **Cart drawer:** quantity controls, a separate line for each size, and a running total.
- **Checkout (demo):** payment method choice (UPI, Card, Net banking, Cash on delivery), delivery address form with validation, and an order confirmation screen.
- **Light and dark themes:** follows the device setting, with a manual toggle in the header.

## Project structure

```
threadwell/
├── index.html   Page structure (header, hero, categories, grid, cart, modal)
├── styles.css   All styling, themes and responsive layout
├── app.js       Products, sizes, pricing, cart, product window, checkout
└── README.md    This file
```

## Getting started

1. Put the files in one folder and keep their names unchanged.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari).

No installation is needed. The Google Fonts stylesheet needs an internet connection. Without one, the page falls back to Georgia and the system font.

To serve it locally instead of opening the file directly:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Sizes

| Category | Sizes |
|---|---|
| Men's and women's clothing | S, M, L, XL, XXL |
| Kids' clothing | 2-3Y, 4-5Y, 6-7Y, 8-9Y |
| Men's shoes | UK 6 to 11 |
| Women's shoes | UK 3 to 8 |
| Kids' shoes | 10C, 11C, 12C, 13C, 1Y, 2Y, 3Y |

## Pricing

The listed price is the price of the smallest size. Each larger size adds 30 rupees.

Example: a shirt listed at 1,299 rupees costs 1,299 for S, 1,329 for M, 1,359 for L, 1,389 for XL and 1,419 for XXL.

To change the step, edit `STEP` in `app.js`:

```js
var STEP=30;
```

## Customising

- **Add or edit products:** change the `P` array at the top of `app.js`. Each entry is `[id, name, type, audience, price, emoji, tint]`, where type is `cloth` or `shoe` and audience is `men`, `women` or `kids`.
- **Quality details:** edit the `Q` object in `app.js`. Each entry is `[material, grade, rating, care, fit]`, keyed by product id.
- **Colours and fonts:** edit the CSS variables at the top of `styles.css` (`--accent`, `--bg`, `--surface` and others).

The demo uses emoji in place of product photos. To use real images, store them in an `images/` folder and update the product card and product window in `app.js`.

## Security measures in this demo

- **Content-Security-Policy:** only scripts and styles from your own files are allowed, plus Google Fonts. No inline scripts or styles, no outside images and no network requests to other sites.
- **XSS protection:** all text is written to the page with `textContent`, never `innerHTML`.
- **Input validation:** search input is sanitised and length-limited. Checkout checks the name, 10-digit mobile number, 6-digit PIN code and address.
- **Cart integrity:** saved cart data in browser storage is checked against the catalogue and valid sizes on load, so tampered entries are ignored. Quantities are capped at 10 per line.
- **No sensitive data:** the demo never collects card numbers, CVV codes or UPI PINs.

## Going to production

This demo trusts the browser. A real store must not. Prices, stock and payments have to be handled on a server.

Recommended additions:

| Area | What to add |
|---|---|
| Back end | Node.js with Express, Django or Spring |
| Database | PostgreSQL for products, users, orders and stock |
| Accounts | Signup and login with passwords hashed using argon2 or bcrypt, secure session cookies or JWT |
| Payments | A hosted gateway such as Razorpay, Stripe or PayU, so card data never touches your server |
| Server checks | Recalculate prices and check stock on the server, never trust prices sent by the browser |
| Protection | HTTPS everywhere, CSRF protection, rate limiting, parameterised queries |
| Extras | Order history, product images, reviews, email confirmations, admin panel |

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.

## Licence

Free to use and modify for learning and personal projects.
