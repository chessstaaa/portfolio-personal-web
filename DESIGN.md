---
name: chessstaa portfolio
description: Cool light portfolio on pale blue with blue-grey accents for a Computer Engineering graduate working in web and data.
colors:
  background: "#EEF6FF"
  surface-alt: "#EEF6F5"
  surface: "#DDE5F0"
  border: "#C4CDE0"
  foreground: "#1E293B"
  accent: "#3F5573"
  accent-foreground: "#EEF6FF"
  accent-secondary: "#B5C0CD"
  muted: "#475569"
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

A light, cool, professional portfolio for recruiters who skim. A pale blue carries the page, a pale mint alternates the sections, blue-grey cards and chips sit on top, and one deep blue-grey accent marks every action. Standard layout, executed precisely: the palette is the personality. The roles below were fixed by the owner and are the single reference; change values only in `src/app/globals.css`. The page is light only (`color-scheme: light`).

## Colors

All colors are tokens in `src/app/globals.css` and reach components as Tailwind classes. Components never contain hex values.

- **Background `#EEF6FF`** (`bg-background`): the page, the navbar, and the fill of cards that sit on a mint section.
- **Surface alt `#EEF6F5`** (`bg-surface-alt`): every second section (About, Portfolio, Contact).
- **Surface `#DDE5F0`** (`bg-surface`): cards and chips.
- **Border `#C4CDE0`** (`border-border`): thin borders on chips.
- **Foreground `#1E293B`** (`text-foreground`): main text and headings.
- **Accent `#3F5573`** (`bg-accent`, `text-accent`, `text-accent-text`): primary buttons, active nav link, hover fills, links, role line, company names, tech icons. Text on a fill is `accent-foreground` `#EEF6FF` (7.0:1).
- **Accent secondary `#B5C0CD`** (`border-border-strong`): lines only: card, button and navbar borders. 1.7:1 on background, so it never carries text or essential icons.
- **Muted `#475569`** (`text-muted`): secondary text. 7.0:1 on background, 6.9:1 on mint, 6.0:1 on surface.

Derived values: `muted` and `accent-foreground` are the only colors not in the owner's list. Accent as text: 7.0:1 on background, 6.9:1 on mint, 6.0:1 on surface. Foreground: 13.4:1, 13.3:1, 11.5:1. All reading text clears WCAG AA.

## Typography

Geist (via `next/font`) throughout. Display capped at 4.5rem with -0.025em tracking, section headings 1.875rem, body 1.125rem at a 65ch measure, and 10px bold for the monogram tiles in Tech Stack. Names and section titles are set in capitals as in the source copy.

## Layout

One 72rem column, 24px side padding, 112px of vertical padding per section on desktop. Sections alternate off-white and surface full-bleed; there are no divider rules between them. The navbar is sticky on the background with a thin blue-grey rule beneath.

## Shapes

8px radius for buttons, chips, and inputs; 16px for cards. Borders are 1px.

## Components

- **Primary button:** accent fill, `accent-foreground` text, 8px radius; brightens on hover. Used once per context (My Portfolio, Repository).
- **Secondary button / social link:** thin blue-grey border, background fill; on hover the fill turns accent with light text.
- **Chip:** surface fill, 1px `border` color, no heavy outline.
- **Card:** surface fill with a thin blue-grey border. On a mint section the card uses the background fill.
- **Nav link:** muted by default; accent fill with light text when its section is in view.
- **Photo slot:** shows the photo, or a dashed placeholder until the file exists in `public/`.
- **Focus ring:** 2px accent, offset 3px, on every focusable element.

## Do's and Don'ts

- Do keep every color a token; add new ones in `globals.css`, not in components.
- Don't set text in accent secondary (`#B5C0CD`); it is for lines only.
- Don't add a dark theme without a new brief.
- Don't add gradients, glows, or shadows; depth comes from surface versus background.
