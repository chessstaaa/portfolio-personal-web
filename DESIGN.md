---
name: chessstaa portfolio
description: Dark portfolio on pure black with a gold-sand accent for a Computer Engineering graduate working in web and data.
colors:
  background: "#000000"
  surface: "#2D2D2D"
  accent-secondary: "#A67C52"
  accent: "#D9C5A0"
  foreground: "#E5DFD0"
  muted: "#B8B2A4"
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
    textColor: "{colors.background}"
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

A dark, quiet portfolio for recruiters who skim. Pure black carries the page, one warm sand accent marks what matters, and a copper line work holds structure. Standard layout, executed precisely: the palette is the personality, not the layout. The palette below was fixed by the owner and is the single reference; change it only in `src/app/globals.css`.

## Colors

All colors are tokens in `src/app/globals.css` and reach components as Tailwind classes. Components never contain hex values.

- **Background `#000000`** (`bg-background`): the page, and the fill of cards that sit on a surface section.
- **Surface `#2D2D2D`** (`bg-surface`): navbar, cards, chips, and every second section (About, Portfolio, Contact) so sections alternate against the black ones.
- **Accent `#D9C5A0`** (`text-accent`, `bg-accent`): the primary accent. Buttons, section headings, the role line, company names, the active nav link, and hover states.
- **Accent secondary `#A67C52`** (`border-strong`, `text-accent-secondary`): lines and icons only. Card and chip borders, the navbar rule, and tech and social icons. It reaches 3.7:1 on surface, so it never carries text.
- **Foreground `#E5DFD0`** (`text-foreground`): main text.
- **Muted `#B8B2A4`** (`text-muted`): the one derived value, a softened foreground for secondary text. 9.9:1 on background, 6.5:1 on surface.
- **Accent foreground**: text on the primary accent is the background black, 12.4:1.

Contrast on tested pairs: text 15.8:1 on background and 10.4:1 on surface; accent 12.4:1 and 8.2:1.

## Typography

Geist (via `next/font`) throughout. Display capped at 4.5rem with -0.025em tracking, section headings 1.875rem, body 1.125rem at a 65ch measure, and 10px bold for the monogram tiles in Tech Stack. Names and section titles are set in capitals as in the source copy.

## Layout

One 72rem column, 24px side padding, 112px of vertical padding per section on desktop. Sections alternate black and surface full-bleed; there are no divider rules between them. The navbar is sticky on surface with a copper rule beneath.

## Shapes

8px radius for buttons, chips, and inputs; 16px for cards. Borders are 1px.

## Components

- **Primary button:** accent fill, black text, 8px radius; brightens slightly on hover. Used once per context (My Portfolio, Repository).
- **Secondary button / social link / chip:** copper border, surface or background fill, foreground text; border and text turn accent on hover.
- **Card:** surface fill with a copper border. On a surface section the card uses the background fill instead, so it still separates.
- **Nav link:** muted by default, accent when its section is in view.
- **Photo slot:** shows the photo, or a dashed copper placeholder until the file exists in `public/`.

## Do's and Don'ts

- Do keep every color a token; add new ones in `globals.css`, not in components.
- Do use the accent for one thing per area, and copper only for lines and icons.
- Don't put copper text on the surface; it falls below 4.5:1.
- Don't add a light theme without a new brief; the page is dark only (`color-scheme: dark`).
- Don't add gradients, glows, or shadows; depth comes from surface versus background.
