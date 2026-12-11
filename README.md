# Arohi Developers – Website

Multi-page website for **Arohi Developers, Earth Movers (Pune)**, built with React, Vite, Tailwind CSS and Lucide icons.

Pages: Home · About Us · Services · Machinery · Projects · Davos · Contact Us (plus a 404 page).

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (download from https://nodejs.org, choose the LTS version).

```bash
cd arohi-developers-website
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

To create the production build: `npm run build` (output goes to `dist/`). Preview it with `npm run preview`.

---

## 2. Put it on GitHub

1. Create a free account at https://github.com and click **New repository** (e.g. `arohi-developers-website`). Leave "Add a README" unticked.
2. In this folder run:

```bash
git init
git add .
git commit -m "Arohi Developers website"
git branch -M main
git remote add origin https://github.com/<your-username>/arohi-developers-website.git
git push -u origin main
```

(Or use GitHub Desktop: *File → Add local repository → Publish repository*.)

---

## 2b. Deploy on Hostinger (www.arohidevelopers.com)

1. `npm run build` (the domain is set in `.env.production`).
2. Upload the **contents** of `dist/` (including the hidden `.htaccess`) into `public_html` with hPanel File Manager.
3. Install the free SSL certificate in hPanel. The `.htaccess` redirects to https://www and makes page refreshes work.

## 3. Deploy on Vercel (alternative)

1. Sign in at https://vercel.com with your GitHub account.
2. Click **Add New… → Project**, pick the `arohi-developers-website` repository and click **Import**.
3. Vercel detects **Vite** automatically (Build command `npm run build`, Output directory `dist`). Click **Deploy**.
4. Your site is live at `https://<project-name>.vercel.app`. Every push to GitHub redeploys it automatically.

**Custom domain (optional):** Project → Settings → Domains → add your domain (e.g. `arohidevelopers.com`) and follow the DNS steps. Then add an environment variable `VITE_SITE_URL` = `https://www.yourdomain.com` (Settings → Environment Variables) and redeploy, so SEO tags and the sitemap use it.

`vercel.json` already makes page refreshes on `/about`, `/services`, etc. work and sets caching headers.

---

## 4. Editing content

| What | Where |
| --- | --- |
| Company name, phones, WhatsApp, email, address, founder name, social links, hours | `src/config/site.js` |
| Services and their descriptions | `src/data/services.js` |
| Machinery cards (add real models/specs here) | `src/data/machinery.js` |
| Project gallery photos, titles and categories | `src/data/projects.js` |
| Davos page text, photo and caption | `src/pages/Davos.jsx` |
| Customer testimonials (section stays hidden until you add one) | `src/data/testimonials.js` |
| All photo links in one place | `src/data/images.js` |
| Colours and fonts | `src/index.css` (the `@theme` block) |
| Default SEO title/description and Google structured data | `index.html` |

### Things still to fill in

- **Founder's name** (and optional photo): `src/config/site.js → founder`. Until then the About page shows "Our Founder".
- **Social media links**: `src/config/site.js → social`. Icons appear only for links you add.
- **Working hours** (optional): `src/config/site.js → hours`.
- **Machine models/specifications**: `src/data/machinery.js` (currently "To be updated").
- **Real project photos**: see below.
- **"JCB on Rent in Pune"**: not used anywhere yet. If you offer machines on rent, add a service line for it in `src/data/services.js`.

### Replacing photos with your own

The site currently uses free, royalty-free stock photographs (Unsplash licence) as placeholders, loaded from Unsplash's image CDN in optimised sizes.

1. Copy your photo into `public/images/`, e.g. `public/images/site-baner.jpg` (landscape, about 1600–2000 px wide, JPG or WebP, under ~400 KB).
2. In `src/data/images.js` (or directly in `src/data/projects.js`), change the entry to `'/images/site-baner.jpg'`.

### Logo files

`public/brand/` holds the logo versions used on the site (transparent background, made for dark backgrounds). `brand-assets/` holds your original logo and a full-size transparent copy.

---

## 5. Contact form

The enquiry form works out of the box: when a visitor presses **Send Enquiry**, WhatsApp opens with all their details filled in, addressed to +91 95037 40266 (with an email fallback).

To receive enquiries **by email directly** instead:

1. Go to https://web3forms.com, enter `snnaik8522@gmail.com` and get your free Access Key.
2. In Vercel → Settings → Environment Variables add `VITE_WEB3FORMS_KEY` = your key, and redeploy (or paste it into `src/config/site.js → web3formsKey`).

---

## 6. SEO checklist after going live

- Create/claim your **Google Business Profile** for "Arohi Developers" at the Sinhgad Road address. This matters most for "JCB services in Pune" type searches.
- In **Google Search Console** add your domain and submit `https://yourdomain/sitemap.xml` (generated automatically at build time).
- Update `mapQuery` in `src/config/site.js` to your exact Google Maps listing once it exists.

---

## Project structure

```
src/
  config/      site.js (company details), navigation.js
  data/        services, machinery, projects, testimonials, images
  components/  Navbar, Footer, PageHero, ServiceCard, ServiceDetail, MachineryCard,
               ProjectGallery, Testimonials, ContactForm, CTASection, FloatingContact,
               SectionHeading, Reveal (scroll animation), Seo, Logo, SocialLinks, Icons
  pages/       Home, About, Services, Machinery, Projects, Contact, NotFound
public/        logo, favicon, social share image, manifest
```
