# 🚀 Developer Portfolio

A modern, professional, dark-futuristic portfolio for a **Full Stack & Blockchain Developer**.
Built with **React + Vite + Tailwind CSS + Framer Motion** — fully responsive, SEO-optimized and fast.

![Tech](https://img.shields.io/badge/React-18-22d3ee) ![Tech](https://img.shields.io/badge/Tailwind-3-38bdf8) ![Tech](https://img.shields.io/badge/Framer_Motion-11-a855f7)

---

## ✨ Features

- 🎨 **Dark futuristic design** with glassmorphism (frosted-glass) surfaces
- 📱 **Fully responsive** — mobile, tablet and desktop
- 🌀 **Smooth animations** powered by Framer Motion
- ⚡ **Fast & SEO-optimized** — Vite build, meta tags, Open Graph, JSON-LD structured data
- 🎚️ **Theme switcher** — dark/light mode + 4 accent colors (persisted to localStorage)
- ✨ **Animated particle background** on a lightweight canvas (no heavy deps)
- 🖱️ **Custom cursor** (auto-disabled on touch devices)
- 📊 **Scroll progress bar**
- ⏳ **Animated loading screen**
- 🔤 **Professional typography** (Inter + JetBrains Mono)

### Sections
Hero · About · Skills · Projects · Experience (timeline) · Services · Testimonials · Contact

---

## 📦 Tech Stack

| Layer       | Choice                        |
| ----------- | ----------------------------- |
| Framework   | React 18                      |
| Build tool  | Vite 5                        |
| Styling     | Tailwind CSS 3                |
| Animation   | Framer Motion 11              |
| Icons       | lucide-react                  |
| SEO         | react-helmet-async + meta tags|

---

## 🛠️ Installation

> Requires **Node.js 18+** and npm.

```bash
# 1. Go into the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server (opens http://localhost:5173)
npm run dev

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## ✏️ Customization

**Everything you need to edit lives in one file:**

```
src/data/content.js
```

There you can change:

- Your **name**, titles, tagline, email, location
- **Social links** (GitHub, LinkedIn, X, etc.)
- **About** text and stats
- **Skills** (with proficiency levels for the bars)
- **Projects** (title, description, tech badges, GitHub + demo links)
- **Experience** timeline entries
- **Services** offered
- **Testimonials**

### Other tweaks

| What                    | Where                                            |
| ----------------------- | ------------------------------------------------ |
| Colors / accent themes  | `src/index.css` (`:root` CSS variables)          |
| Fonts                   | `index.html` (Google Fonts link) + `tailwind.config.js` |
| SEO meta / Open Graph   | `index.html`                                     |
| Favicon                 | `public/favicon.svg`                             |
| Add your photo          | Drop into `public/`, then use `<img>` in `src/components/sections/About.jsx` |
| Resume download         | Put `resume.pdf` in `public/` (already wired to the hero button) |

### Hooking up the contact form

The form currently opens the visitor's mail client via `mailto:` (no backend needed).
To use a real service, edit `handleSubmit` in `src/components/sections/Contact.jsx`
and `fetch()` your endpoint — e.g. [Formspree](https://formspree.io),
[Resend](https://resend.com), or your own API.

---

## 🚢 Deployment

This is a static site — deploy the `dist/` folder anywhere:

- **Vercel** → import the repo, framework preset = *Vite*, deploy.
- **Netlify** → build command `npm run build`, publish directory `dist`.
- **GitHub Pages** → `npm run build`, then push `dist/` (set `base` in `vite.config.js` if not at root).

Remember to update the absolute URLs in `index.html` (`https://yourdomain.com/`)
and the social `sameAs` links in the JSON-LD block.

---

## 📁 Project Structure

```
portfolio/
├── index.html              # HTML shell + SEO meta + structured data
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx            # App entry
    ├── App.jsx             # Composition root
    ├── index.css           # Tailwind + theme tokens + glass utilities
    ├── data/
    │   └── content.js      # 👈 ALL your content lives here
    ├── hooks/
    │   ├── useTheme.js
    │   └── useScrollSpy.js
    └── components/
        ├── ui/             # LoadingScreen, CustomCursor, ScrollProgress,
        │                   # ParticlesBackground, ThemeToggle, SectionHeading, GlassCard
        ├── layout/         # Navbar, Footer
        └── sections/       # Hero, About, Skills, Projects, Experience,
                            # Services, Testimonials, Contact
```

---

## 📄 License

MIT — free to use and adapt for your own portfolio. A credit link is appreciated but not required.
