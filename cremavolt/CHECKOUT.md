# Shopify checkout: the shortest path to payment

The site never takes card details itself. **Buy now** sends the shopper straight to Shopify's hosted, secure checkout through a cart permalink: `https://<shop>.myshopify.com/cart/<variantId>:1?utm_…`. There is no cart step in between. This guide sets up that checkout so paying takes as few fields and taps as possible.

Shopify renames menus from time to time. If a label below doesn't match, use the search bar in the Shopify admin.

## 1. Connect the site (5 min)

1. Create the product with **two variants**: `1-pack` at the single price and `2-pack` at the bundle price.
2. Copy each variant ID. Open the product, click the variant, and take the number at the end of the URL.
3. In `src/data/product.json`, set:
   - `checkout.shopifyDomain`, for example `cremavolt.myshopify.com`;
   - `offers[0].shopifyVariantId`, the 1-pack ID;
   - `offers[1].shopifyVariantId`, the 2-pack ID.
4. Run `npm run build`, deploy, then test **Buy now** on `/go`. It should open the Shopify checkout with the right pack already in it.

## 2. Make checkout one page and short

Go to **Settings → Checkout**.

| Setting | Choose | Why |
|---|---|---|
| Checkout layout | **One-page** | Everything on one screen; fewer drop-offs on mobile |
| Customer contact | **Email** (phone optional) | One field instead of two |
| Customer accounts | **Don't require** / guest checkout allowed | Forcing account creation is a top cause of abandoned carts |
| Full name | **Only require last name** | Fewer required fields |
| Company name | **Don't include** | Not needed for consumers |
| Address line 2 | **Optional** (or hidden) | Fewer fields |
| Shipping address phone | **Optional** | Fewer required fields |
| Address autocomplete | **On** | Fills the address after a few keystrokes |
| Tipping | **Off** | Out of place for a product store |
| Email marketing opt-in | Checkbox shown, **not pre-checked** | Grows your list legally |

## 3. Express payment buttons: the biggest win from video traffic

Go to **Settings → Payments**. Turn on Shopify Payments, then:

- **Shop Pay**: one-tap for its saved users;
- **Apple Pay** and **Google Pay**: Face ID or fingerprint, with no typing;
- **PayPal**.

They show at the top of checkout as express buttons. Many mobile buyers from TikTok and Instagram will pay without typing anything.

## 4. Free shipping and taxes

- Go to **Settings → Shipping and delivery**. In the US zone, set a rate named **Free shipping** at **$0.00**. Add the delivery estimate in its description, for example "5–8 business days". Only state a time your supplier actually meets.
- Go to **Settings → Taxes**. Turn on automatic US sales tax. The site already says "Taxes calculated at checkout".

## 5. Brand the checkout so it feels like the same store

Go to **Settings → Checkout → Customize** (the checkout editor).

- **Logo:** the CremaVolt wordmark.
- **Main button colour:** `#C2410C` (orange). Accent: `#1C1210`.
- **Background:** `#FBF6EF` (cream) or white.
- **Font:** Inter.

## 6. Policies (required, linked in the checkout footer)

Go to **Settings → Policies** and fill in **Refund**, **Privacy**, **Terms of service**, **Shipping** and **Contact**. They should match the site's policy pages: `/returns`, `/privacy-policy`, `/terms-of-service`, `/shipping` and `/contact`.

## 7. Recover the people who don't finish

Go to **Marketing → Automations** and turn on **Abandoned checkout**. Send it 1 hour after the checkout is abandoned, with the subject line "Your espresso is waiting ☕" and a link back to checkout. Don't invent a discount or a deadline you won't honour.

## 8. Tracking that counts sales correctly

Install the official Shopify apps:
- **Google & YouTube**;
- **Facebook & Instagram**;
- **TikTok**.

They send **Purchase** events from the checkout. The site sends `view_item`, `add_to_cart` and `begin_checkout` itself.

## 9. Final test before spending on ads

- [ ] On your phone, open `/go`, pick the 2-pack, then tap **Buy now**. The checkout should show **2-pack** at the right price, with free shipping.
- [ ] Apple Pay or Google Pay appears at the top of checkout.
- [ ] Place a test order (Shopify's test mode or a real order you refund). It shows up in Orders, and the Purchase event appears in each ads platform.
- [ ] Do the same from an ad link that carries `?utm_source=tiktok`. The UTM is still on the checkout URL.
