# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and HR screening candidates for Software Engineer, Full-Stack, and data roles. They skim quickly, want to see who Darrell is, what he can build, and a fast route to his CV or contact details.

## Product Purpose
Personal portfolio of Darrell Chesta Adabi (Computer Engineering graduate, Telkom University, based in Bogor). It presents his background, tech stack, projects, and experience. Success: a recruiter downloads the CV or gets in touch.

## Positioning
A Computer Engineering graduate who bridges clean full-stack web engineering with data analysis and data science. Web and data are presented as equal strengths.

## Operating Context
Single-page site with anchored sections: Home, About, Skills (tech stack), Portfolio (project carousel), Experience, Contact. Content structure was carried over from an earlier portfolio (reference/chessstaa.html, gitignored); its visual design is deliberately not carried over.

## Capabilities and Constraints
- Stack: Next.js App Router, TypeScript, Tailwind CSS (color tokens in src/app/globals.css), react-icons.
- Content lives in src/data/ (skills, projects, experiences); one component per section in src/components/.
- English only, no Indonesian version.
- Contact form is not connected to any backend yet.
- Matplotlib, Seaborn, Tableau, Adobe apps, and Clip Studio Paint use generic icons because react-icons has no brand glyphs for them.

## Brand Commitments
Name: Darrell Chesta Adabi (nav wordmark "CHESTA", handle chessstaa). Links: github.com/chessstaaa, linkedin.com/in/chessstaa, instagram.com/chessstaa. Existing copy for Hero, About, and Contact is the author's own and stays unless he changes it.

## Evidence on Hand
- One real project: Personal Website (Web Design, NOV 2025), repo github.com/chessstaaa/portfolio-web.
- Open gaps, not to be fabricated: no other projects, Experience descriptions are Lorem ipsum, CV file and hero photo (public/foto-hero.jpg) and project screenshot (public/projects/personal-porto-web.png) not yet added, no live demo URL.
- Experience roles on file: Graphic Designer (PT. Art Indonesia, 2022-2023), UI/UX, Frontend and Backend Developer (Purwadhika, 2024-2025).

## Product Principles
- Serve the skimming recruiter: identity, role, and a path to the CV or contact are never more than a glance away.
- Web and data get equal weight; neither is a footnote.
- Show only what is real. Placeholders stay visibly incomplete rather than being filled with invented claims.
- Keep content in data files so updates never require touching components.
