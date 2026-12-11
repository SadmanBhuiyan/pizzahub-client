# PizzaHub Client

A warm, modern pizza ordering front end built with the Next.js App Router. Local
vendors list their pizzas, customers customize and order them, and admins keep
the marketplace running.

This is the client for **Assignment 9**. The API lives in a separate Express
project: [pizzahub-server](https://github.com/tigermursa/pizzahub-server).

## Features

### Customers

- Browse the full menu with search, category tabs and sorting
- Private item details page with a step-by-step customizer (size, crust, toppings)
- Persistent slide-over cart saved in localStorage
- Checkout with delivery date, address and a message for the kitchen
- One order per cart item, with live status (pending / accepted / rejected / cancelled)
- Customer dashboard: overview, my orders, profile settings
- Wishlist (optional feature): save pizzas with the heart button
- Cancel pending orders

### Vendors

- Vendor dashboard: overview, my menu items, add menu item, customer orders,
  subscription and profile settings
- Menu item create / edit / delete with ImgBB image uploads
- Availability toggle and admin approval status
- Accept or reject customer orders
- Free plan limit of 3 active items, Premium plan with unlimited items
- Stripe Premium subscription checkout ($19.99/month)

### Admins

- Admin dashboard: overview, manage users, manage menu items, transactions
- Approve, reject or deactivate menu items
- Block and unblock users (blocked users are signed out)
- View subscription payments recorded from Stripe webhooks

### Extras

- Dark / light theme toggle
- Fully responsive bento-style design
- Brand palette: warm off-white `#FAF7F2`, white cards, charcoal `#1E1E1E`,
  tomato `#D62828`, amber `#FCBF49` and basil `#4C956C`

## Tech stack

- **Next.js 16** (App Router, JavaScript / JSX, Turbopack)
- **React 19**
- **Better Auth** with the MongoDB adapter, Google OAuth and the JWT plugin
- **MongoDB** (official driver)
- **ShadCN UI** (Base UI components) + **Tailwind CSS v4**
- **Framer Motion** for hero and card animations
- **Sonner** for toasts, **next-themes** for dark mode
- **Recharts**, **lucide-react** and other ShadCN dependencies

## Install and run

```bash
npm install
cp .env.example .env      # fill in the values below
npm run dev               # http://localhost:3000
```

Run the API too:

```bash
cd ../pizzahub-server
npm install
cp .env.example .env
npm run dev               # http://localhost:8000
```

### Seed the demo accounts

Start this client first, then run `npm run seed` in the server project. The seed
asks Better Auth to create the accounts, then adds menu items and sample orders.
Default accounts:

| Role     | Email                 | Password       |
| -------- | --------------------- | -------------- |
| Admin    | admin@pizzahub.test   | Admin@1234     |
| Vendor   | slice@pizzahub.test   | Vendor@1234    |
| Vendor   | crust@pizzahub.test   | Vendor@1234    |
| Customer | eater@pizzahub.test   | Customer@1234  |

Admin accounts can **never** be created through the public sign up page. The
seed creates one through the Better Auth API and then promotes it in MongoDB.

## Environment variables

| Name                    | Purpose                                              |
| ----------------------- | ---------------------------------------------------- |
| `BETTER_AUTH_SECRET`    | Secret used to sign Better Auth sessions and JWTs    |
| `BETTER_AUTH_URL`       | Base URL of this client (used by Better Auth)        |
| `NEXT_PUBLIC_APP_URL`   | Public client URL (trusted origin)                   |
| `NEXT_PUBLIC_SERVER_URL`| URL of the Express API (defaults to localhost:8000)  |
| `MONGODB_URI`           | MongoDB connection string                            |
| `GOOGLE_CLIENT_ID`      | Google OAuth client id                               |
| `GOOGLE_CLIENT_SECRET`  | Google OAuth client secret                           |

Stripe and ImgBB secrets live only on the server. The client calls the server
for checkout and uploads, so no secret keys are exposed to the browser.

### Google OAuth redirect URI

Add this authorised redirect URI in Google Cloud Console:

```
http://localhost:3000/api/auth/callback/google
```

Use your deployed client URL in production.

## Project structure

```
src/
  app/
    (main)/          public pages: home, menu, item details, checkout, payment
    (auth)/          sign in and sign up
    dashboard/       role-aware customer, vendor and admin dashboards
    api/auth/        Better Auth route handler
  components/        navbar, cart, menu cards, dashboard UI, ShadCN primitives
  lib/               auth, API client, cart, wishlist, formatting, validation
  proxy.js           route protection using the Better Auth session cookie
```

## Links

- Live site: `https://pizzahub-client.vercel.app`
- Server API: `https://pizzahub-server.vercel.app`
- Client repo: `https://github.com/tigermursa/pizzahub-client`
- Server repo: `https://github.com/tigermursa/pizzahub-server`

## Notes

- `.env` files are ignored by git. Only `.env.example` is committed.
- The item details page is private: signed-out visitors are redirected to sign in.
- Vendor Premium activates only after Stripe confirms payment through a verified
  webhook.
