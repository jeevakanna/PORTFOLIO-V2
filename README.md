# Jeeva Kanna — Portfolio

Personal portfolio of **Jeeva Kanna**, a Business Analyst in FinTech with hands-on product management exposure across OMS implementation, trading platforms, requirements ownership (BRD / PRD / SOP), SQL, Power BI, Python and AI.

**Live site:** https://jeevakanna.github.io/PORTFOLIO-V2/

---

## Highlights

- **Single-page, section-based layout:** Home, About, Experience, Projects, Skills, Certifications, Contact
- **Animated neural-network canvas background**, drawn in vanilla JavaScript
- **Certificate lightbox:** 10 course certificates and a professional licence, each opened in an accessible `<dialog>`
- **Resume viewer** with a downloadable PDF
- **Responsive and accessible:** skip link, semantic landmarks, ARIA labels, keyboard-friendly navigation, mobile menu
- **SEO-ready:** Open Graph and Twitter cards, canonical URL, `sitemap.xml`, `robots.txt`, web manifest
- **No framework, no build step:** plain HTML, CSS and JavaScript

## Tech stack

| Layer | Details |
| --- | --- |
| Markup | HTML5 |
| Styling | Vanilla CSS (`assets/css/styles.css`), glassmorphism cards, Google Fonts (Cormorant Garamond, Inter, Manrope) |
| Behaviour | Vanilla JS (`assets/js/app.js`, `assets/js/bg-neural.js`) |
| Hosting | GitHub Pages via GitHub Actions |

## Project structure

```
.
├── index.html              # The whole site
├── 404.html                # Custom not-found page
├── site.webmanifest        # PWA metadata
├── sitemap.xml
├── robots.txt
├── _headers / vercel.json  # Optional headers and config for Netlify / Vercel
├── .nojekyll               # Tells GitHub Pages to serve files as-is
├── .github/workflows/
│   └── pages.yml           # Deploys to GitHub Pages on every push to main
└── assets/
    ├── css/styles.css
    ├── js/                 # app.js, bg-neural.js
    ├── images/             # portrait, Open Graph image, resume preview
    ├── certs/              # certificate images
    ├── docs/               # resume PDF
    └── favicon.svg
```

## Run locally

No install needed. Serve the folder with any static server:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then open http://localhost:8000.

## Deployment

The site deploys automatically with GitHub Pages.

1. Push to the `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions** (one-time setup).
3. The **Deploy to GitHub Pages** workflow publishes the site.

To serve the site from the root domain `https://<username>.github.io/`, name the repository `<username>.github.io`.

## Customising

- **Content:** edit the sections in `index.html`
- **Look and feel:** edit the colours, spacing and fonts in `assets/css/styles.css`
- **Certificates:** add an image to `assets/certs/` and a matching card in the Certifications section, with `data-k` set to the image's file name (without the extension)
- **Resume:** replace `assets/docs/Jeeva_Kanna_Resume.pdf`
- **SEO URLs:** update the canonical, `og:url` and `og:image` tags in `index.html`, plus `sitemap.xml` and `robots.txt`, if the site URL changes

## Contact

- **Email:** jeevakanna1244@gmail.com
- **LinkedIn:** [linkedin.com/in/jeeva-kanna-da1244](https://www.linkedin.com/in/jeeva-kanna-da1244/)
- **GitHub:** [@jeevakanna](https://github.com/jeevakanna)

## Licence and usage

© Jeeva Kanna. All rights reserved. The content, images, certificates and resume are personal and may not be reused without permission. Feel free to take inspiration from the structure and layout.
