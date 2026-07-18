# Noor Interior Design — Website

A bilingual (EN/AR) portfolio website for Noor Interior Design, Muscat. Black, white, and gold — matching your logo.

---

## 📁 File Structure

```
noor-interior/
├── index.html              ← Homepage (hero, portfolio archive, contact)
├── pages/
│   ├── about.html          ← Noora's story (4 chapters)
│   ├── project-01.html     ← Case study — copy this structure for each project
│   ├── project-02.html
│   └── ... (project-03 through project-10)
├── css/
│   └── main.css            ← All styles (colors, fonts, layout)
├── js/
│   └── main.js              ← Interactions: slider, language toggle, scroll reveal
└── assets/
    ├── logos/
    │   ├── noor-logo.png        ← Your logo (transparent bg, used in nav/footer)
    │   └── noor-logo-solid.png  ← Solid-background version (used as favicon)
    └── projects/
        ├── hero-bg.jpg      ← Homepage hero background image
        ├── project-01/
        │   ├── cover.jpg    ← Portfolio card thumbnail
        │   ├── hero.jpg     ← Case study hero (full-bleed)
        │   ├── mood-1.jpg … mood-7.jpg   ← Mood board images
        │   ├── render-1.jpg … render-4.jpg ← 3D renders
        │   ├── mat-1.jpg … mat-4.jpg     ← Material close-ups
        │   ├── before.jpg / after.jpg    ← Before/after slider photos
        │   └── final-1.jpg … final-7.jpg ← Final photography
        └── project-02/ … project-10/ (same structure)
```

Your two uploaded logo files are already placed in `assets/logos/`. The nav bar automatically renders the logo in white (via a CSS filter) since it sits on a black background — no need to make a separate white version.

---

## ✏️ How to Edit Content

Every editable spot is marked with an `<!-- EDIT: ... -->` comment in the HTML. Open any file on GitHub, click the pencil (✏️) icon to edit in your browser, search for `EDIT:`, and replace the placeholder text or `[bracketed text]` with the real content.

**Homepage (`index.html`)**
- Hero tagline, brand statement, intro paragraph
- Portfolio card titles, types, and material swatch colors
- Contact details (email, phone, address, Instagram)

**About page (`pages/about.html`)**
- Chapter titles (I–IV) and body text — Noora's story
- Design philosophy quote
- Credentials (education, awards, years of experience)

**Each project page (`pages/project-01.html` etc.)**
- Project title, type, location, year, area
- Design concept statement + client brief / challenge / strategy
- Process phase names and descriptions
- Material names and descriptions
- Before/after caption
- Design narrative (4 paragraphs)

### Adding Images
Replace a placeholder `<div>` with an `<img>` tag. Example — change:
```html
<div class="project-card-placeholder">Add Cover Photo</div>
```
to:
```html
<img src="../assets/projects/project-01/cover.jpg" alt="Project Name" loading="lazy" />
```
To upload an image on GitHub: open the target folder (e.g. `assets/projects/project-01/`) → **Add file → Upload files** → drag your photo in, naming it to match the `src` path exactly (e.g. `cover.jpg`).

### Adding Arabic Translations
Most text has an English `<span class="lang-en">` and an Arabic `<span class="lang-ar" style="display:none;...">` right beside it, or `data-en="..."` / `data-ar="..."` attributes. Fill in the Arabic version in the matching spot — the language button switches between them automatically.

---

## 🚀 Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `noor-interior-website`) and upload all files from this folder (keep the folder structure intact).
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from branch → main → / (root)** → **Save**.
4. Your site goes live at `https://[your-username].github.io/noor-interior-website/` within a minute or two.
5. Every time you edit a file or upload an image on GitHub, the live site updates automatically (usually within ~60 seconds).

### Custom domain (optional)
1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `noorinterior.om`).
2. Add a `CNAME` file to the repo root containing just your domain on one line.
3. Point your domain's DNS to GitHub's servers (GitHub's docs walk through the exact records).

---

## 📬 Making the Contact Form Work

The form currently shows a "Thank you" message but doesn't send an email anywhere. To connect it:

**Option A — Formspree (easiest, free tier available)**
1. Create an account at formspree.io and set up a form to get an endpoint URL.
2. In `index.html`, find `<form class="contact-form"` and follow Formspree's instructions to point the form's `action` at your endpoint.

**Option B — EmailJS (no backend needed)**
1. Sign up at emailjs.com and follow their JavaScript integration guide.
2. Replace the `handleContact()` function near the bottom of `index.html` with their send code.

---

## 🌐 Language Support

- English content: `data-en="..."` attributes or `.lang-en` elements.
- Arabic content: `data-ar="..."` attributes or `.lang-ar` elements.
- The toggle button (top right of the nav) swaps between them and remembers the visitor's choice for next time.

---

## 📝 Notes

- Recommended image sizes: hero images 1920×1080px+; portfolio card covers ~760×1040px; detail shots ~1200×800px.
- Use JPG or WebP for photos — keep files under ~500KB each where possible for fast loading.
- The site is fully responsive (mobile, tablet, desktop) and the before/after slider works with touch.
- If an image file is missing, the page shows a labeled placeholder instead of breaking — so you can add photos gradually.
