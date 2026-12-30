# ASAL online store

A complete clothing store built with Next.js 15, Tailwind CSS and Stripe.

## What's included

**Shopping**
- Home page: hero, category tiles, best sellers, new arrivals, brand story, newsletter
- Shop page with search, category, size, colour and price filters, sale and in-stock toggles, and 5 sort options
- Product pages: photo gallery, colour and size pickers, quantity, stock warnings ("Only 6 left"), sold-out state, details/shipping/returns tabs, related products
- Slide-out cart with free-shipping progress bar, plus a full cart page
- Wishlist (saved in the shopper's browser)
- Sale prices with strike-through, "New" and "Sold out" badges

**Checkout and payments (Stripe)**
- Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay and Link
- Prices are checked on the server, so nobody can change them in their browser
- Discount codes, standard and express shipping (free over $100), shipping address and phone collection
- Sales tax: Stripe Tax (every province) or one fixed rate such as Ontario HST
- Order confirmation page and automatic email receipts
- Webhook for new orders and refunds

**Pages:** Our story, Contact (with form), FAQ, Shipping & returns, Size guide, Privacy policy, Terms, 404

**Technical:** mobile-first responsive design, SEO titles, Google product data, sitemap.xml, robots.txt, accessible keyboard and screen reader support, app icon from your logo

## Orders, tracking and accounts

- **Order numbers:** every order gets a number like `ASAL-7K3F9Q` the moment checkout starts. It shows on the thank-you page and on the Stripe receipt email.
- **Tracking:** customers enter their order number and email at `/track`, or sign in and open **My account** to see every order.
- **Accounts:** customers can create an account (`/account/register`) and sign in (`/account/login`).
- **Admin:** open `/admin` to see orders, change their status (Confirmed, Shipped, Delivered, Cancelled) and add the carrier and tracking number. Customers see the update straight away, with a link to the carrier's tracking page.
- **Who is admin:** set `ADMIN_EMAILS` in Netlify (Site configuration > Environment variables), e.g. `you@gmail.com`, then create an account on the site with that same email. Do this right away, before anyone else can register with it.
- **Preview mode:** until a Stripe key is added, checkout places *test* orders with no payment, so you can try the whole flow. They are marked "Test" everywhere.
- **Where data lives:** orders, accounts and sessions are stored in Netlify Blobs (free, built in). Passwords are stored as salted scrypt hashes, never as plain text.

## 1. Run it on your computer

```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000

## 2. Turn on card payments (Stripe)

1. Create a free account at https://dashboard.stripe.com/register and verify your business (Canada).
2. **Developers > API keys**: copy the *Secret key* (`sk_test_...`) into `.env.local` as `STRIPE_SECRET_KEY`.
3. **Settings > Payment methods**: make sure Cards, Apple Pay and Google Pay are on.
4. Test a payment with card `4242 4242 4242 4242`, any future date, any CVC.
5. **Tax**: either turn on Stripe Tax and set `STRIPE_AUTOMATIC_TAX=true`, or create a tax rate (Products > Tax rates, e.g. "HST 13%") and put its ID in `STRIPE_TAX_RATE_ID`.
6. **Discount codes**: Products > Coupons > create a 10% coupon, then add a promotion code named `WELCOME10` (the newsletter form tells subscribers to use it).
7. **Emails**: Settings > Emails > turn on "Successful payments" so customers get receipts.
8. When you're ready to go live, switch to your `sk_live_...` key.

## 3. Put it online (Vercel, free)

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new, import the repo and click Deploy.
3. In the Vercel project, open **Settings > Environment Variables** and add everything from `.env.example` (with your real values). Set `NEXT_PUBLIC_SITE_URL` to your domain.
4. In Stripe, open **Developers > Webhooks > Add endpoint**: `https://YOUR-DOMAIN/api/webhook`, events `checkout.session.completed` and `charge.refunded`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET` and redeploy.
5. Add your own domain in Vercel under **Settings > Domains**.

## 4. Edit your products

Everything is in **`lib/products.ts`**: names, prices (in cents), colours, sizes, stock, descriptions and photos.
- To use your own photos, put them in `public/products/` and use paths like `"/products/hoodie-front.jpg"`.
- Store settings (email, shipping prices, free-shipping amount, return days, social links) are in **`lib/site.ts`**.
- Orders, refunds and customers are managed in your Stripe dashboard.

## Before launch: checklist

- [ ] Replace the sample products, prices and stock with your real ones
- [ ] Replace the stock photos with your own product photos
- [ ] Update `lib/site.ts` with your real email and social links
- [ ] Have the Privacy policy and Terms reviewed (they are templates)
- [ ] Connect the newsletter and contact form to an email service (see comments in `app/api/newsletter/route.ts` and `app/api/contact/route.ts`)
- [ ] Stock numbers in `lib/products.ts` don't go down automatically after a sale. Update them yourself, or add a database later

## Photo credits

Sample photos are free to use under the Unsplash License (images.unsplash.com) and the Pexels License (images.pexels.com):
Priscilla Du Preez, Nicola D'Anna, Hanna Morris, Sincerely Media, Gabriel Dizzi, Brooke Cagle, kevin laminto, John Arano, CHUTTERSNAP, Guillaume Bolduc.
Asia collection: iKshana Productions, Reza (ratul72), Mohammad Al Jannat Rakin, Abayas Boutique, Abdulrhman Alkhnaifer, Subhra Jyoti Paul (Unsplash); Thura Min Khaung (Pexels).

**Preview photos:** everything in `public/products/asia/` is a temporary placeholder for previewing the design. These photos belong to other brands and photographers, so replace them with your own product photos before the site goes public or takes orders.

## Order emails (Resend)

Customers get an email when their order is confirmed, shipped (with the courier tracking link) and delivered, and the shop owner (ADMIN_EMAILS) gets an alert for each new order.

1. Sign up free at https://resend.com and create an API key.
2. In Netlify > Site configuration > Environment variables, add `RESEND_API_KEY` with that key, then redeploy.
3. Until you verify your own domain in Resend, emails can only go to the email you signed up to Resend with. Once you buy a domain, verify it in Resend and set `EMAIL_FROM` to e.g. `ASAL <orders@yourdomain.com>`.
