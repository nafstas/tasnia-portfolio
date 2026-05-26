# Tasnia Nafs — Portfolio

A production-grade personal portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** — custom dark theme with purple accent
- **Lucide React** — icons
- Deployed on **Vercel**

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Home (hero, stats, featured)
│   ├── about/            # About, experience, certificates
│   ├── education/        # Education timeline + publications
│   ├── skills/           # Skills grouped by category
│   ├── projects/         # All projects with filter
│   ├── honors/           # Awards and competitions
│   └── contact/          # Contact links + CV download
├── components/
│   ├── ui/               # Navbar, Footer, Badge, Card, SectionHeader
│   └── sections/         # Page-specific sections
├── data/
│   └── index.ts          # ALL content lives here — edit this file
└── app/globals.css       # Base styles and CSS variables
```

## Updating Content

All content is centralized in **`src/data/index.ts`**. To update:

- **Add a project**: add an object to the `projects` array
- **Add an award**: add to the `honors` array
- **Update bio**: edit `profile.bio`
- **Add a publication**: add to `publications` array

No code changes needed — just edit the data file.

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Select your repo → Deploy

Done. Vercel auto-detects Next.js.

## Customization

- **Colors**: Edit `tailwind.config.ts` — change purple values to any color
- **Fonts**: Edit `globals.css` — swap Google Fonts import
- **Logo**: Edit `src/components/ui/Navbar.tsx` — change `TASNIA.NAFS`
- **Nav links**: Edit the `navLinks` array in `Navbar.tsx`
