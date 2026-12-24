---
name: chessstaa portfolio
description: Clean monochrome neutral portfolio on off-white with a near-black accent for a Computer Engineering graduate working in web and data.
colors:
  background: "#F8F9FA"
  surface-alt: "#E1E2E4"
  surface: "#E1E2E4"
  border: "#D2D5D8"
  foreground: "#1F2328"
  accent: "#1F2328"
  accent-foreground: "#F8F9FA"
  muted: "#5B6470"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  tile:
    fontFamily: "Geist, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1
rounded:
  md: "8px"
  lg: "16px"
spacing:
  section: "112px"
  card: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "32px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
---

# Design System: chessstaa portfolio

## Overview

A light, clean, professional monochrome portfolio for recruiters who skim. Off-white carries the page, a light grey alternates the sections and fills cards and chips, and near-black marks text and every action. No other hue exists. Hierarchy comes from type size and weight, spacing, and thin borders. The roles below were fixed by the owner and are the single reference; change values only in `src/app/globals.css`. The page is light only (`color-scheme: light`).

## Colors

All colors are tokens in `src/app/globals.css` and reach components as Tailwind classes. Components never contain hex values.

- **Background `#F8F9FA`** (`bg-background`): the page, the navbar, and the fill of cards that sit on a grey section.
- **Surface alt `#E1E2E4`** (`bg-surface-alt`): every second section (About, Portfolio, Contact). Used sparingly.
- **Surface `#E1E2E4`** (`bg-surface`): cards and chips. Chips have no border.
- **Border `#D2D5D8`** (`border-border`, `border-border-strong`): thin borders, rules, hover lines. Never text.
- **Foreground `#1F2328`** (`text-foreground`): main text and headings.
- **Accent `#1F2328`** (`bg-accent`, `text-accent`, `text-accent-text`): same value as foreground. Primary buttons and icons. Text on an accent fill is `accent-foreground` `#F8F9FA` (15.6:1).
- **Interactive neutral fill `#E1E2E4`** (`bg-surface-alt`): hovered navigation links and the current section link use this fill with foreground text; it replaces the accent fill for these states.
- **Muted `#5B6470`** (`text-muted`): secondary text. 5.7:1 on background, 4.6:1 on surface.

`#E1E2E4` and `#D2D5D8` are never text colors. Foreground is 15.6:1 on background and 12.2:1 on surface. All reading text clears WCAG AA (4.5:1).

## Typography

Geist (via `next/font`) throughout. Display scales from 3rem on mobile to 4.5rem on large screens, with -0.025em tracking. Section headings are 1.875rem. Body text scales from 0.875rem on mobile to 1.125rem on large screens, with a 65ch measure where appropriate. Tech Stack monogram tiles use 10px bold text. Names and section titles are set in capitals as in the source copy.

## Layout

One 72rem column with 24px side padding. Sections use 80px vertical padding on mobile and 112px from the medium breakpoint. Sections alternate background and surface full-bleed; there are no divider rules between them.

The navbar is sticky, 64px tall, and has a thin border rule beneath. Below 1024px it uses a hamburger that opens a vertical menu; at wider sizes the menu is horizontal. The mobile menu has 8px between links and the desktop menu has 6px. The active section is determined by the section crossing a marker around 40% down the viewport, with the final section selected at page end.

The Hero section fills at least the viewport below the navbar. Below 768px it stacks its content and photo, constrains and centers the text block, and makes the portfolio button full width. At 768px it switches to a two-column layout with 60px vertical padding; at 1024px the columns become asymmetric. The About section stacks below 768px and centers its photo; from 768px it places the photo on the left beside the text.

## Shapes

8px radius for buttons, chips, and inputs; 16px for cards. Borders are 1px.

## Components

- **Primary button:** accent fill, `accent-foreground` text, 8px radius; brightens on hover. Used for primary actions. The Hero portfolio button is full width below 768px and content-width at larger sizes.
- **Secondary button / social link:** thin border, background fill; on hover the fill turns accent with light text.
- **Chip:** surface fill, no border, 8px radius.
- **Card:** surface fill with a thin border. On a grey section the card uses the background fill.
- **Nav link:** muted by default; hover and active section use a surface-alt fill with foreground text. The Contact Me link is a persistent accent-filled CTA; its hover fill is surface-alt.
- **Tech Stack:** chips wrap and are centered. The collapsed list shows 12 items below 640px and 16 items from 640px to 767px; at 768px and above it shows all items. Below 768px, a centered Show all / Show less button toggles the full list.
- **Experience:** entries use a carousel. Internship and Bootcamp entries show their type; Bootcamp entries use the program name plus “Student” as the role (for example “Full-Stack Web Development Student”) and show “Bootcamp” as their type. Optional technology icons appear between the description and certificate button when an entry defines technologies. A View Certificate button appears only when a certificate URL exists; other entries do not show it.
- **Photo slot:** shows the photo, or a dashed placeholder until the file exists in `public/`.
- **Focus ring:** 2px accent, offset 3px, on every focusable element.

## Do's and Don'ts

- Do keep every color a token; add new ones in `globals.css`, not in components.
- Don't set text in `#E1E2E4` or `#D2D5D8`; they are for fills and lines only.
- Don't add any accent hue; hierarchy comes from size, weight, spacing and thin borders.
- Don't add a dark theme without a new brief.
- Don't add gradients, glows, or shadows; depth comes from surface versus background.
