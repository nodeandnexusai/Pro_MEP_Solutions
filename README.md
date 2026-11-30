# ConstructEM Next.js rebuild

## Project blueprint

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── trades/page.tsx
│   ├── contact/page.tsx
│   └── globals.css
├── components/
│   ├── layout/       # Navbar, Footer, PageHero
│   └── sections/     # CTA and page-level visual sections
└── lib/              # Navigation and content constants
public/
└── images/           # Curated, de-duplicated source imagery
```

The original downloaded HTML and `*_files` directories remain available as migration references. Runtime pages do not load their tracking scripts, WordPress styles, or duplicate assets.

## Run locally

```powershell
cd "C:\Users\Saad\OneDrive\Desktop\PRO MEP SOLUTION\constructem-site"
npm install
npm run dev
```

Open `http://localhost:3000`. The routes are `/`, `/about`, `/services`, `/trades`, `/faqs`, and `/contact`.

## Local admin control panel

Run the dev server, then open `http://localhost:3000/admin`. Enter any 4+ character access code for this local preview panel. It stores announcement text, brand colors, and section visibility preferences in this browser's local storage.

This is a local prototype, not production authentication. Before sharing an admin link with a client, connect the panel to Supabase Auth and a database so access is private across devices.

## Migration roadmap for a fresh clone

```powershell
npx create-next-app@latest constructem-site --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd constructem-site
New-Item -ItemType Directory -Force public\images, public\icons
Copy-Item "..\source-capture\Best Design & Estimating Services for Construction Projects_files\*.webp" public\images
npm run build
```

For future asset migrations, copy only referenced images/SVGs into `public/images` or `public/icons`, rename them semantically, and update the corresponding content constant. Do not copy the captured analytics, tag-manager, minified WordPress, or duplicated per-page files.

## Verify a production build

```powershell
npm run build
npm run start
```

The build statically prerenders the content routes. The contact form uses `@formspree/react` with form ID `xnpdkbvr`. Set and verify the client's destination email for this form in the Formspree dashboard; no additional environment variables are required.

The visitor's email is included as the reply-to address. Formspree's current free plan allows 50 submissions per month; check its pricing page for current limits.
