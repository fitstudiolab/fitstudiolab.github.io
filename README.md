# FitStudioLab Official Website

The official website for **FitStudioLab** — an independent software studio developing high-performance, privacy-first Android and iOS applications.

Designed with a clean, minimal, and premium aesthetic inspired by Apple, Linear, GitHub, Proton, and Stripe. Built strictly using vanilla web standards for zero-dependency portability and zero-build GitHub Pages deployment.

---

## ⚡ Features

- **Zero Framework Footprint**: Built using HTML5, modern CSS3 (Custom Properties / Grid / Flexbox), Vanilla JavaScript (ES6+), and SVG vectors.
- **Scalable Architecture**: Applications, FAQs, roadmaps, and changelogs are driven dynamically via JSON datasets (`data/apps.json`, `data/faq.json`, `data/roadmap.json`, `data/changelog.json`).
- **Offline / Local Fallback**: Dynamic JS rendering gracefully falls back to embedded defaults when opened directly via `file://` protocol or restricted local offline environments.
- **Design System & Modern Themes**: Full CSS Custom Property token system with primary blue, emerald accents, and automatic OS / manual dark mode toggling (`prefers-color-scheme`).
- **Responsive Layout**: Mobile-first architecture supporting screens from 320px up to 1600px+.
- **Accessibility & Performance**: Target Lighthouse 100 on Performance & Accessibility. Visible focus rings, ARIA labels, semantic HTML, and skip links.
- **PWA & SEO Ready**: Includes `manifest.json`, vector favicon SVG, `robots.txt`, `sitemap.xml`, Open Graph tags, Twitter Cards, and JSON-LD structured data.

---

## 📂 Project Structure

```
fitstudiolab/
├── index.html            # Homepage (Hero, Featured Apps, Value Pillars, Support CTA)
├── apps.html             # Application catalog (Dynamic filtering & live search)
├── donate.html           # Donation page (PayPal, GitHub Sponsors, VietQR Bank transfer)
├── support.html          # Help center (Searchable FAQ accordion, Bug & Feature links)
├── privacy.html          # Transparent privacy policy (Zero tracking, local storage)
├── about.html            # Studio story, craftsmanship philosophy, and open source values
├── 404.html              # Custom GitHub Pages error fallback page
├── README.md             # Project documentation & maintainer guide
├── robots.txt            # Search engine indexing directives
├── sitemap.xml           # XML Sitemap
├── manifest.json         # Progressive Web App manifest
├── css/
│   └── style.css         # Complete BEM design system stylesheet
├── js/
│   └── main.js           # Core vanilla JS engine (Theme, App Catalog, FAQ, Toast, Clipboard)
├── data/
│   ├── apps.json         # Schema-driven application data catalog
│   ├── faq.json          # Support FAQ categories & questions
│   ├── roadmap.json      # Studio development roadmap
│   └── changelog.json    # Mobile app version release history
└── assets/
    ├── logo/
    │   └── logo.svg       # Studio vector emblem & logo
    ├── icons/
    │   ├── google-play.svg
    │   ├── app-store.svg
    │   ├── github.svg
    │   ├── privacy.svg
    │   └── donation.svg
    ├── images/
    │   └── hero-graphic.svg # High-definition vector mockup illustration
    └── favicon/
        └── favicon.svg   # Vector browser favicon
```

---

## 🚀 Local Development

No Node.js, `npm install`, or bundlers required.

1. **Option 1 (Direct)**: Open `index.html` in any web browser.
2. **Option 2 (Local Server)**:
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Or using PHP built-in server
   php -S localhost:8000
   ```
   Open `http://localhost:8000` in your web browser.

---

## 🌐 Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Navigate to **Repository Settings** -> **Pages**.
3. Under **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `root (/)`
4. Click **Save**. The website will be live at `https://<username>.github.io/fitstudiolab/` or your custom domain.

---

## 📑 JSON Data Architecture

Adding new apps requires zero code changes to HTML or JS. Simply append a new entry to `data/apps.json`:

```json
{
  "id": "app-id",
  "name": "App Name",
  "description": "App description text...",
  "icon": "assets/logo/logo.svg",
  "version": "v1.0.0",
  "category": "Utilities",
  "badge": "New",
  "featured": true,
  "features": ["Feature 1", "Feature 2"],
  "googlePlay": "https://play.google.com/store/apps/details?id=com.fitstudiolab.appid",
  "appStore": "https://apps.apple.com/app/app-name/id1234567890",
  "github": "https://github.com/fitstudiolab/app-id",
  "privacy": "privacy.html#app-id"
}
```

---

## 📄 License

&copy; 2026 FitStudioLab. Code licensed under [MIT License](LICENSE).
