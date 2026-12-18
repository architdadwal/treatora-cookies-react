# Treatora Cookies — React storefront

A mobile-first, animated React + Vite storefront for Treatora Cookies. Product imagery is taken from the images supplied for this project; the four products from the menu artwork are separate listings.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Upload the contents of `dist/` to your hosting provider.

## Before launch

1. Open `src/main.jsx`.
2. Replace `WHATSAPP_NUMBER` with the Treatora order number in international format, digits only (example: `919876543210`).
3. Replace `INSTAGRAM_URL` with the brand's Instagram profile URL.
4. Confirm product pricing and box quantities before accepting orders.

## Store features

- Four separate products: Chocolate Callet, Pistachio Kunafa, Sugar Cookie and Oatmeal Raisin.
- Box of 2 and Box of 4 prices from the supplied menu.
- Add-to-cart, quantity controls, subtotal and WhatsApp order message.
- Product filters, mobile navigation, responsive layouts and floating WhatsApp CTA.
