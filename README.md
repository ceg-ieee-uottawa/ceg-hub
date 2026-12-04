# Computer Engineering Chapter

One page. Dark, picture led, as few words as we can get away with.

## Run it

```sh
npm install
npm run dev
```

## Change the words, the links, the photos

Everything is in **`src/content/site.ts`**. No component holds a string of its
own, so nothing else needs opening. `src/content/types.ts` says what shape that
file has, which is where the editor autocomplete comes from.

| To change | Edit |
|---|---|
| The two hero words, the line under them, the button | `hero` |
| Instagram, LinkedIn, Luma, email | `links` |
| The three cards (Verilog, Conference, Industry Day) | `pillars` |
| The Industry Day video and its poster frame | `industryDay` |
| The photo strip | `gallery.photos` |
| Section headings | `gallery.title`, `events.title`, `join.title` |

## Change the colours

**`src/styles/tokens.css`**, seven values. Tailwind reads them through
`tailwind.config.js`, so nothing is hardcoded anywhere else.

## Photos and video

Drop files into `public/`:

- `public/brand/` — `logo.png`, `hero.jpg`
- `public/gallery/` — the strip, plus one picture per pillar card
- `public/video/` — `industry-day.mp4` and `industry-day-poster.jpg`

The video starts muted, because no browser will autoplay sound. The button on
it turns the sound on, and that click is the viewer's own.

## Upcoming events

`scripts/fetch-luma.mjs` reads the Luma calendar's iCal feed and writes
`public/events.json`. It runs before every build, so the page ships a plain
list and calls nothing at runtime. Point it at the feed:

```sh
LUMA_ICS="https://api.lu.ma/ics/get?entity=calendar&id=..." npm run events
```

A calendar that is down writes an empty list rather than breaking the build.
Rebuilding is what refreshes the events, so the deploy wants a scheduled run.

## Stack

Vite, React, TypeScript, Tailwind. No component library and no router: one page.
