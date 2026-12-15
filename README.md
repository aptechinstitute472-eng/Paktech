# Elect.PK

Pakistan's certified marketplace for used and brand new **Mobile Phones**, **Laptops**, **Tablets**, **Computers**, and **Smartwatches** — featuring 120-point inspection reports, PTA/IMEI & Serial verification, 30-day model price history charts, side-by-side comparison, and buyer reviews.

- **Author:** Aryan Jan Baloch
- **Contact:** [balocharyanjan@gmail.com](mailto:balocharyanjan@gmail.com)

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Typecheck

```bash
npm run lint
npm run build
```

Production static files are generated inside `dist/`.

---

## Deploy Anywhere (Zero-Config)

### 1. GitHub Pages (Automatic)
1. Push this repository to GitHub (`main` or `master` branch).
2. Go to **Repository Settings → Pages → Source** and select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow will automatically install, typecheck, build `dist/`, and publish your site.

### 2. Vercel
1. Import the GitHub repository on [vercel.com](https://vercel.com).
2. `vercel.json` is already configured (`npm run build` → `dist`). Click **Deploy**.

### 3. Netlify
1. Connect the GitHub repository on [netlify.com](https://netlify.com) or drag-and-drop the `dist/` folder.
2. `netlify.toml` is already configured (`npm run build` → `dist`).
