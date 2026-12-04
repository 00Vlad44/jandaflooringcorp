# J & A Corporation Website

The official website for **J & A Corporation**, a renovation company offering flooring, kitchens, bathrooms, additions and carpentry.

**Live site:** [jandaflooringcorp.com](https://jandaflooringcorp.com)

---

## Overview

This is a static website (plain HTML, CSS and JavaScript) hosted for free on **GitHub Pages**. The domain is registered with **Porkbun**.

The site has three main jobs:

1. Show the quality of our work through project photos
2. Explain each service clearly
3. Make it easy for visitors to request a free quote

## Tech Stack

| Part | Tool |
| --- | --- |
| Hosting | GitHub Pages (free) |
| Domain and DNS | Porkbun |
| Pages | HTML5, CSS3, vanilla JavaScript |
| Quote form | Formspree (or Web3Forms) |
| Business email | Porkbun email forwarding (info@jandaflooringcorp.com) |
| SSL / HTTPS | Provided free by GitHub Pages |

No build tools, frameworks or databases are needed. Edit a file, push it to GitHub, and the site updates.

---

## Site Structure

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Hero photo, list of services, featured projects, quote button |
| Flooring | `services/flooring.html` | Service description, photos, quote button |
| Kitchens | `services/kitchens.html` | Service description, photos, quote button |
| Bathrooms | `services/bathrooms.html` | Service description, photos, quote button |
| Additions | `services/additions.html` | Service description, photos, quote button |
| Carpentry | `services/carpentry.html` | Service description, photos, quote button |
| Our Work | `gallery.html` | Every project, with filter buttons by service |
| About | `about.html` | Company story, experience, service area, licensing and insurance |
| Contact | `contact.html` | Free quote form, phone, email, service area |
| Thank You | `thank-you.html` | Shown after someone submits the quote form |
| Not Found | `404.html` | Shown when a page does not exist |

## Folder Structure

```
jandaflooringcorp/
├── index.html
├── gallery.html
├── about.html
├── contact.html
├── thank-you.html
├── 404.html
├── services/
│   ├── flooring.html
│   ├── kitchens.html
│   ├── bathrooms.html
│   ├── additions.html
│   └── carpentry.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── main.js          # Mobile menu, small page effects
│   │   └── gallery.js       # Gallery filter buttons and lightbox
│   └── img/
│       ├── logo/
│       ├── hero/
│       ├── flooring/
│       ├── kitchens/
│       ├── bathrooms/
│       ├── additions/
│       └── carpentry/
├── CNAME                    # Contains: jandaflooringcorp.com
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## Adding Photos

Photos are the most important part of this site. Follow these rules so the site stays fast and looks consistent.

### 1. Check every photo before using it

- No house numbers, street signs or licence plates visible
- No family photos, mail or personal items in the shot
- Get the homeowner's permission before posting their project

### 2. Resize and compress

Phone photos are too large to upload as they are. Before adding any photo:

1. Open [squoosh.app](https://squoosh.app) (free, works in the browser)
2. Resize to **1600px wide** for full size photos
3. Make a second copy at **600px wide** for gallery thumbnails
4. Save as **WebP** at about 75% quality
5. Aim for under **300 KB** per full size photo

### 3. Name files clearly

Use lowercase words separated by hyphens. Include the service, the project and the stage.

```
[service]-[project]-[stage]-[number].webp
```

Examples:

```
kitchens/kitchen-white-shaker-before-1.webp
kitchens/kitchen-white-shaker-after-1.webp
bathrooms/bathroom-walk-in-shower-after-2.webp
flooring/flooring-oak-hardwood-after-1.webp
```

Thumbnails use the same name with `-thumb` at the end:

```
kitchens/kitchen-white-shaker-after-1-thumb.webp
```

Good file names help Google understand the photos. `IMG_4821.jpg` tells it nothing.

### 4. Add the photo to the gallery

In `gallery.html`, copy an existing gallery item and update it. The `data-category` value controls which filter button shows it.

```html
<figure class="gallery-item" data-category="kitchens">
  <a href="assets/img/kitchens/kitchen-white-shaker-after-1.webp">
    <img
      src="assets/img/kitchens/kitchen-white-shaker-after-1-thumb.webp"
      alt="White shaker kitchen remodel with quartz countertops"
      loading="lazy"
      width="600"
      height="450">
  </a>
  <figcaption>White Shaker Kitchen Remodel</figcaption>
</figure>
```

Allowed categories: `flooring`, `kitchens`, `bathrooms`, `additions`, `carpentry`

Always write a real description in `alt`. It helps visually impaired visitors and improves search ranking.

---

## Quote Form Setup

GitHub Pages cannot send emails on its own, so the quote form uses Formspree.

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form and set the notification email to info@jandaflooringcorp.com
3. Copy the form endpoint (it looks like `https://formspree.io/f/abcd1234`)
4. Paste it into the form in `contact.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <input type="text" name="name" placeholder="Full name" required>
  <input type="email" name="email" placeholder="Email" required>
  <input type="tel" name="phone" placeholder="Phone number">
  <select name="service" required>
    <option value="">What do you need?</option>
    <option>Flooring</option>
    <option>Kitchen</option>
    <option>Bathroom</option>
    <option>Addition</option>
    <option>Carpentry</option>
    <option>Other</option>
  </select>
  <textarea name="message" placeholder="Tell us about your project"></textarea>
  <button type="submit">Get My Free Quote</button>
</form>
```

5. Submit a test quote and confirm the email arrives

Web3Forms works the same way if Formspree's free limit becomes a problem.

---

## Deployment

### Publishing the site

1. Push the code to the `main` branch of this repository
2. Go to **Settings → Pages**
3. Under **Build and deployment**, set Source to **Deploy from a branch**
4. Select the `main` branch and the `/ (root)` folder, then save

Every push to `main` updates the live site within a minute or two.

### Connecting the domain

Do these steps in order. Adding the domain in GitHub first protects it from being taken over by someone else.

**Step 1: GitHub**

1. Go to **Settings → Pages**
2. Under **Custom domain**, type `jandaflooringcorp.com` and save
3. This creates the `CNAME` file in the repo. Do not delete it.

**Step 2: Porkbun**

1. Log in to Porkbun and open **DNS** for jandaflooringcorp.com
2. Delete the default parking records
3. Add these records:

| Type | Host | Answer |
| --- | --- | --- |
| A | *(leave blank)* | 185.199.108.153 |
| A | *(leave blank)* | 185.199.109.153 |
| A | *(leave blank)* | 185.199.110.153 |
| A | *(leave blank)* | 185.199.111.153 |
| CNAME | www | `YOUR-GITHUB-USERNAME.github.io` |

**Step 3: HTTPS**

1. Wait for DNS to update (usually under an hour, up to 24 hours)
2. Go back to **Settings → Pages** and check **Enforce HTTPS**

### Business email

1. In Porkbun, click the envelope icon next to the domain
2. Under **Email Forwarding**, create `info` and forward it to the business Gmail
3. Send a test email to info@jandaflooringcorp.com to confirm it works

Note: replies will come from the Gmail address, not the info@ address. Porkbun's hosted email is needed to send from info@.

---

## Previewing Changes Locally

Open the project folder in a terminal and run:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl + C`.

Opening the HTML files directly by double clicking also works, but some links and scripts behave better with the local server.

---

## Editing Content

| To change | Edit this file |
| --- | --- |
| Phone number, email, service area | Header and footer in every `.html` file |
| Colours, fonts, spacing | `assets/css/styles.css` |
| A service description | The matching file in `services/` |
| Homepage hero photo | `index.html` and `assets/img/hero/` |
| Gallery projects | `gallery.html` and `assets/img/[service]/` |

Tip: the header and footer are repeated on every page. When the phone number or email changes, search the whole project for the old value so nothing gets missed.

---

## SEO Checklist

Each page should have:

- [ ] A unique `<title>` such as `Kitchen Renovations | J & A Corporation`
- [ ] A `<meta name="description">` of about 150 characters
- [ ] One `<h1>` heading that says what the page is about
- [ ] The service area mentioned in the text
- [ ] `alt` text on every image

Site wide:

- [ ] `sitemap.xml` lists every page
- [ ] `robots.txt` points to the sitemap
- [ ] Site submitted to [Google Search Console](https://search.google.com/search-console)
- [ ] Every page tested on a phone

---

## Launch Checklist

- [ ] Domain connected and HTTPS enforced
- [ ] info@jandaflooringcorp.com forwarding works
- [ ] Quote form tested and emails arriving
- [ ] Thank you page shows after submitting the form
- [ ] At least 6 photos per service page
- [ ] All photos compressed, renamed and checked for privacy
- [ ] Phone number and email correct on every page
- [ ] Every link and menu item tested
- [ ] Site checked on mobile, tablet and desktop
- [ ] Site checked in Chrome, Safari and Edge

---

## Future Features

### Google Reviews

Show customer reviews from our Google Business Profile on the homepage and next to the quote form on each service page.

**Before starting:**

- [ ] Create and verify the Google Business Profile for J & A Corporation
- [ ] Collect a few reviews from past customers (text them the review link from the Business Profile after each job)

**Options to choose from:**

| Option | Cost | Pros | Cons |
| --- | --- | --- | --- |
| Jotform Google Reviews widget | Free | Paste one embed code, updates automatically | Less control over the design |
| Elfsight Google Reviews widget | Paid plan needed (free plan stops showing after 200 views a month) | Many layouts, updates automatically | Monthly cost |
| Hand coded review cards | Free | Fastest loading, matches the site design exactly | New reviews must be added by hand |

**Plan:**

1. Try the Jotform widget first and paste the embed code into `index.html`
2. If it does not fit the design, switch to hand coded review cards in a new `assets/css` section
3. Add a "See all our reviews on Google" button linking to the Business Profile
4. Add a "Leave us a review" link in the footer

---

## Contact

**J & A Corporation**
Flooring · Kitchens · Bathrooms · Additions · Carpentry

- Website: [jandaflooringcorp.com](https://jandaflooringcorp.com)
- Email: info@jandaflooringcorp.com
- Phone: (773) 491-9649
- Service area: Naperville, Illinois

© J & A Corporation. All rights reserved.
