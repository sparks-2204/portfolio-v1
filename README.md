# Portfolio

Personal Portfolio Website of Sai Puneeth Balaji. Minimalist Style Portfolio built using Astro, Tailwind CSS, Lucide Icons.

## Run it

Requires Node 22.23 or newer.

```sh
npm install
npm run dev
```

Build and preview the production output:

```sh
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`. Deploy that folder to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or any static host.

## Edit your content

Everything you need to change is in **`src/data/site.ts`**. It is commented at the top and grouped in this order:

1. `name`, `tagline`, `description`
2. `links` — GitHub, LinkedIn, email
3. `resume` — set `show: false` to hide the résumé link
4. `projects` — title, one-sentence description, stack tags, repo, optional demo
5. `experience` — role, organization, period, one or two sentences
6. `about` — your bio
7. `skills` — languages and tools
8. `contactIntro`, `footerNote`

Section ids and labels for the nav live in `src/data/navigation.ts`.

Search for `Your Name`, `Your University`, `Company Name`, `Project Name`, `yourusername`, and `you@example.com` to catch every placeholder.

## Blog

Posts are plain Markdown files in **`src/content/blog/`**. Add a file such as
`src/content/blog/my-new-post.md` and it appears automatically after the next
build and deploy: in the homepage blog section, on the `/blog` archive page, and
at its own `/blog/my-new-post` URL. No TypeScript, component, or route changes
are needed.

Frontmatter is validated by `src/content.config.ts`:

```md
---
title: "Getting Started with Astro"
description: "A practical introduction to building websites with Astro."
pubDate: 2026-12-14
updatedDate: 2026-12-15 # optional
author: "Sai Puneeth Balaji" # optional, defaults to site.name
tags: # optional
  - Astro
  - Web Development
---

Post content starts here.
```

`pubDate` is required. `updatedDate`, `author`, and `tags` are optional. A
missing or blank `tags:` key is treated as an empty list, and a single string
such as `tags: Astro` is accepted too. The build fails with a clear error if a
required field is missing, a date cannot be parsed, or `updatedDate` is earlier
than `pubDate`.

The résumé link points at `public/resume.pdf`, which currently holds a clearly marked placeholder. Replace that file and the link works as-is.

## Design tokens

Colors and type live at the top of `src/styles/global.css`.

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#f7f7f3` | `#121411` |
| Ink | `#151714` | `#eceee7` |
| Muted ink | `#5f635b` | `#9ba095` |
| Rule | `#e1e2da` | `#2a2d27` |
| Accent (moss) | `#3d6b4f` | `#9cc3a2` |

To change the accent, edit `--accent` in both theme blocks. The accent is used sparingly: the period after your name, link hover states, focus rings, and the email underline.

Fonts are self-hosted through Fontsource:

- **Instrument Sans** for display and body text
- **IBM Plex Mono** for section labels, tech tags, and footer details

They are imported once in `src/layouts/Base.astro`.

## Theme behavior

`src/layouts/Base.astro` sets `data-theme` on `<html>` before first paint, so there is no flash of the wrong theme. If a visitor has never used the toggle, the site follows `prefers-color-scheme` and keeps following it if the OS changes. Once they toggle, the choice is stored in `localStorage`.

The toggle uses the View Transitions API for a short radial wipe from the button. If the browser does not support it, or the visitor prefers reduced motion, the theme changes instantly. Without JavaScript, the CSS media query still provides dark mode.

## Custom cursor

The site uses Lucide's `MousePointer2` as a custom cursor, rendered as a fixed overlay in `src/components/CustomCursor.astro`. It follows the pointer 1:1, turns moss and scales slightly over links and buttons, and scales down on click.

It only activates for a fine pointer (`pointer: fine`) and turns itself off when `prefers-reduced-motion: reduce` is set. Touch devices, no-JS visitors, forced-colors mode, and printed pages keep the native cursor. The overlay is `aria-hidden` and `pointer-events: none`, so it never blocks clicks or enters the tab order.

To remove it, delete the `<CustomCursor />` line from `src/layouts/Base.astro`. The remaining styles and script become inert.

## Navigation

`src/components/SectionNav.astro` renders a one-page section index for intro, projects, blog, experience, about, and contact. At 1080px and wider it sits in the left margin as a numbered typographic list with a moss square beside the current section.

Below 1080px the theme toggle and a menu button live in a fixed header bar, so they stay reachable while the page scrolls. The button opens a full-screen paper panel with the same sections set in large display type: numbered rows, a moss square on the current section, and an arrow on hover. The panel drops down from the header, the rows fade in one after another, and choosing a section lifts the panel away while the page scrolls smoothly to that section.

The mobile menu is a native disclosure, so it still opens without JavaScript. Small enhancements handle Escape, closing after a section is chosen, moving focus to the chosen section, and the open/close animation.

The current section updates on scroll: whichever section crosses the upper third of the viewport is marked, and `aria-current="location"` is set on its link. At the bottom of the page the last section stays current. Clicking a link keeps that destination marked while its smooth scroll settles.

To remove the nav, delete `<SectionNav />` from `src/layouts/Base.astro`, remove `<MobileNav />` from `src/components/Hero.astro`, and remove the `.site-nav`, `.top-actions`, and `.mobile-*` rules from `src/styles/global.css`.

## Structure

```
public/
  favicon.svg
  resume.pdf          placeholder — replace this
src/
  components/
    About.astro
    Blog.astro        homepage blog section
    BrandIcon.astro   GitHub / LinkedIn marks
    Contact.astro
    CustomCursor.astro
    Experience.astro
    Hero.astro
    MobileNav.astro   header menu for small screens
    PageHeader.astro  inner-page wordmark + theme toggle
    PostList.astro    shared blog listing
    Projects.astro
    SectionHeading.astro
    SectionNav.astro  desktop section index / scroll spy
    SiteFooter.astro
    ThemeToggle.astro
  content/
    blog/             Markdown posts
  data/
    navigation.ts     section ids and labels
    site.ts           all editable content
  layouts/Base.astro  head, fonts, theme boot script
  lib/blog.ts         collection sorting and date helpers
  pages/
    blog/
      index.astro     blog archive
      [...slug].astro post page for every Markdown file
    index.astro       page composition
  styles/global.css   tokens, components, print styles
  content.config.ts   blog collection schema
```

## Notes

- No carousel or form. The nav is a plain section index, and the contact section links directly to email.
- External links open in a new tab and say so in their accessible labels.
- Focus rings are visible, link labels are explicit, and all text colors meet WCAG AA contrast in both themes.
- Update `site` in `astro.config.mjs` to your real domain if you want absolute URLs in metadata.
