# HiQfluence — website

A proposal-quality rebuild of the HiQfluence marketing site, built with the same
framework and colour language as [hiqfluence.com](https://hiqfluence.com) but
with an original editorial design.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`)
- **next/font** — Inter (sans), Inter Tight (display), Instrument Serif (accent)
- No UI kit, no animation library, no icon package. Everything is hand-built.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
npm run lint
```

Dev on a LAN IP or `127.0.0.1` is allowed via `allowedDevOrigins` in
`next.config.ts`; without it, Next blocks the dev client and the page never
hydrates.

## Structure

```
src/
  app/
    layout.tsx            fonts, metadata, header/footer shell
    page.tsx              home
    services/page.tsx     five services + engagement models
    approach/page.tsx     four steps, six principles, FAQ
    insights/…
      page.tsx            filterable article index
      [slug]/page.tsx     article template (await params)
    contact/page.tsx      validated enquiry form
    privacy/page.tsx      privacy notice
    api/contact/route.ts  demo enquiry endpoint (honeypot + validation)
    not-found.tsx
    sitemap.ts robots.ts globals.css
  components/             header, footer, hero, cards, form, collage, icons…
  lib/content.ts          all copy and article content in one typed file
public/icon.svg
```

## Design notes

- Palette is taken from the reference: paper `#f5f2eb`, ink `#0a0f24`,
  ink-2 `#11183a`, lime `#c8f53c`, signal `#ff7a59`, slate `#4a5068`.
- Layout mirrors the reference IA (dark sticky header, dark hero, alternating
  paper/ink sections, lime CTA) while the type, spacing, numbering and details
  are original.
- Human touches: paper grain, asymmetric 12-column grids, serif italic accents,
  hand-drawn underline, editorial section numbers, annotation copy, a marquee
  of principles, and a restrained scroll reveal.
- Motion respects `prefers-reduced-motion`. Content is server-rendered and
  readable without JavaScript; the reveal only decorates it.

## Before launch

- Replace the demo transport in `src/app/api/contact/route.ts` with your CRM or
  email provider. Submissions are intentionally not written to disk.
- Update `metadataBase`, `sitemap.ts` and `robots.ts` if the domain changes.
- The contact form copy, email addresses and market list are placeholders based
  on the reference site — verify before publishing.
- The collage in the hero is explicitly illustrative; it is not real campaign
  data.
