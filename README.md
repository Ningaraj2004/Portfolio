# Ningaraja G M — Personal Portfolio

A premium, editorial-style personal portfolio for **Ningaraja G M** — Python Developer | Backend Development | AI/ML.

Black-and-white visual identity, oversized typography, asymmetric grids, and smooth Framer Motion animations.

## Live

Deploy on Vercel (free): push this repository to GitHub and import it at [vercel.com/new](https://vercel.com/new). The included `vercel.json` is already configured for Vite — zero extra setup.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion** — section reveals, text animations, mobile menu
- **Lucide React** — icons

## Features

- Sticky navigation with active-section indication and animated mobile menu
- Dramatic black hero with oversized editorial typography and role ticker
- Skills, experience, education and certification rendered from a single content source
- Three project case studies with original CSS/SVG visual mockups, alternating black/white themes, and working GitHub / Live Demo links
- Resume download (`public/Ningaraja_GM_Resume.pdf`) from the navbar, hero and footer
- Responsive from 375px phones to ultrawide desktops, no horizontal overflow
- SEO meta + Open Graph tags, semantic HTML, accessible labels, `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build locally
```

## Project Structure

```
├── public/
│   ├── Ningaraja_GM_Resume.pdf   # downloadable resume
│   └── profile.jpeg              # portrait photo
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectMockups.tsx    # original CSS/SVG project visuals
│   │   ├── Education.tsx
│   │   ├── Certification.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── Reveal.tsx            # shared animation primitives
│   ├── data/
│   │   └── content.ts            # ← all content, links & projects live here
│   ├── hooks/
│   │   └── useActiveSection.ts   # scroll-spy for nav highlighting
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                    # SEO / Open Graph metadata
├── vercel.json                   # Vercel deployment config
└── tailwind.config.js
```

## Updating Content

Everything editable lives in **`src/data/content.ts`**: profile details, social URLs, skills, experience, projects (including GitHub / demo links) and education. Change it once — the whole site updates.

## License

Personal portfolio content © Ningaraja G M. Code is free to use as a reference.
