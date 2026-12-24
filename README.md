# Darrell Chesta Adabi — Personal Portfolio

A single-page portfolio presenting my background, tech stack, projects, and experience as a Computer Engineering graduate working across full-stack web development and data analysis.

**Live site:** [portfolio-personal-web-weld.vercel.app](https://portfolio-personal-web-weld.vercel.app/)

![Portfolio home page](public/Assets/readme-preview.png)

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, Cache Components)
- [React](https://react.dev) 19 with the React Compiler
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- [react-icons](https://react-icons.github.io/react-icons/)
- [Geist](https://vercel.com/font) via `next/font`

## Features

- One page with anchored sections: Home, About, Tech Stack, Projects, Experience, and Contact.
- Navigation that highlights the current section as you scroll.
- Project and experience carousels with swipe support on touch screens.
- CV link (Google Drive) in the hero and the footer.
- Responsive layout from 320px phones to wide desktops.
- Keyboard focus styles, screen reader labels, and reduced-motion support.

## Getting Started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check a production build:

```bash
npm run build
npm run start
```

## Project Structure

```
src/
  app/          Layout, global styles, and the home page
  components/   One component per section (Hero, About, TechStack, ...)
  data/         Skills, projects, and experiences
public/
  Assets/       README preview image
  ImgAssets/    Photos and project screenshots
```

Content lives in `src/data/`: edit `skills.ts`, `projects.ts`, or `experiences.ts` to change what the page shows, without touching the components.

## Contact

- LinkedIn: [linkedin.com/in/chessstaa](https://www.linkedin.com/in/chessstaa/)
- GitHub: [@chessstaaa](https://github.com/chessstaaa)
