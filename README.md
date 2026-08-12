# Uttarayan Academy — Single-Page Coaching Institute Website

A luxury, animated, single-page website for a coaching institute, built with
**React + Vite + Tailwind CSS + Framer Motion**, with **Razorpay** payment
integration for seat reservations. All five navbar links (Home, Philosophy,
Programs, Achievers, Admissions) scroll smoothly within this one page — there
is no React Router and no multi-page routing, so none of the routing-related
deployment issues that come with multi-page apps apply here.

---

## 1. Upload to GitHub (no local install needed)

1. Unzip this folder on your computer — you'll get a folder named
   `uttarayan-academy` containing everything.
2. Go to [github.com/new](https://github.com/new) and create a new, **empty**
   repository (don't add a README, .gitignore, or license — leave it empty).
3. On the new repo's page, click **"uploading an existing file."**
4. Open the unzipped `uttarayan-academy` folder on your computer, select
   **all files and folders inside it** (not the outer folder itself —
   `src`, `public`, `api`, `index.html`, `package.json`, etc.), and drag them
   all into the GitHub upload box at once. Modern Chrome/Edge will preserve
   the folder structure automatically.
5. Scroll down and click **"Commit changes."**
6. Confirm on GitHub that `src/`, `public/`, and `api/` all appear as folders
   in the repo (not flattened) — if they don't, redo the upload by dragging
   the folders themselves rather than the files one by one.

> Tip: hidden files like `.gitignore` and `.env.example` sometimes don't
> appear in your file explorer's selection dialog. That's fine — they're not
> required for the site to build; `.gitignore` only matters once you're using
> Git locally.

---

## 2. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import the repository you just created.
3. Vercel will auto-detect **Vite** as the framework. Leave all build
   settings on their defaults (Build Command: `vite build`, Output
   Directory: `dist`).
4. Click **Deploy**. The first deploy will succeed and the site will be live
   — the payment button will show a friendly "not configured yet" message
   until you complete step 3 below.

---

## 3. Activate real payments (Razorpay)

The payment button calls a serverless function at `/api/create-order`
(in the `api/` folder) which creates a Razorpay order **server-side**, so
your secret key never reaches the browser and the amount can't be tampered
with from the client.

1. Create a free account at [razorpay.com](https://razorpay.com) and
   generate API keys under **Settings → API Keys** (start in **Test Mode**
   to try it safely).
2. In your Vercel project, go to **Settings → Environment Variables** and
   add:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
3. Redeploy (Vercel → Deployments → ⋯ → Redeploy) so the new environment
   variables take effect.
4. Test a payment using Razorpay's [test card numbers](https://razorpay.com/docs/payments/payments/test-card-upi-details/).
5. When you're ready to accept real payments, complete Razorpay's KYC/
   activation and switch to your **Live Mode** keys in the same Vercel
   environment variables.

No other environment variables or configuration are required.

---

## 4. Customize the content

Everything you'll want to edit for launch lives in two files:

- `src/data/content.js` — institute name references, nav labels, stats,
  program details and prices, and **testimonials** (the sample testimonials
  are placeholders — replace them with your own verified results before
  going live, since claiming specific outcomes you can't back up can create
  real liability for a coaching institute).
- `src/data/images.js` — swap any image URL for your own. Every image on
  the site uses the `SmartImage` component, which quietly falls back to a
  styled placeholder if a URL ever fails to load, so a broken link never
  shows up as a broken-image icon on the live site.

Colors and fonts live in `tailwind.config.js` under `theme.extend` if you
want to adjust the palette (currently ivory/white base, brass gold and
oxblood maroon accents) or typography (Fraunces + Manrope).

The "Request a Callback" form currently confirms an enquiry on-screen but
doesn't send it anywhere yet — wire it up to an email/CRM tool such as
[Formspree](https://formspree.io) or a Google Sheet once you're ready
(look for the comment in `src/components/EnquiryForm.jsx`).

---

## 5. Local development (optional)

If you ever do set up a local environment:

```bash
npm install
npm run dev
```

This starts a dev server at `http://localhost:5173`. `npm run build`
produces the production build in `dist/` — the same command Vercel runs.

---

## Project structure

```
uttarayan-academy/
├── api/
│   └── create-order.js       # Razorpay order creation (serverless)
├── public/
│   └── favicon.svg
├── src/
│   ├── components/           # Navbar, Hero, Philosophy, Programs, etc.
│   ├── context/               # Selected-program state shared across sections
│   ├── data/                  # Editable content: text, programs, images
│   ├── hooks/                  # Scroll-spy hook for nav + progress indicator
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```
