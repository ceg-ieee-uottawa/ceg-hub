# Editing the site

One page. Dark, picture led, as few words as we can get away with. The identity comes from the Instagram posters: warm near black, one red, condensed uppercase type, circuit traces.

## Run it

```sh
npm install
npm run dev
```

## Change the words

Every string a visitor reads is in **`src/content/en.ts`** and its twin
**`src/content/fr.ts`**. No component holds a string of its own, so those two
files are the whole translation job. They carry no addresses, so a translation
cannot break a link.

| To change | Edit in `en.ts` and `fr.ts` |
|---|---|
| The two hero words, the line under them, the button | `hero` |
| The three cards (Verilog, Conference, Industry Day) | `pillars` |
| The conference heading and the apply button | `conference` |
| Industry Day, and the sound button on its video | `industryDay` |
| The photo strip heading and its alt text | `gallery` |
| The header button and the last screen | `join` |
| The header links | `nav` |

Adding a language: write `es.ts` next to them, import it in
`src/content/index.ts`, add one line to `dictionaries`. The switch in the header
picks it up and nothing else needs touching. A field missing from the new file
fails the build and names itself.

## Change the links, the photos, the years

**`src/content/shared.ts`**: addresses, image paths, years, the conference
editions. One copy, every language.

| To change | Edit |
|---|---|
| Instagram, LinkedIn, Luma | `links` |
| The hero photograph | `hero.image` |
| Which picture is on which card | `pillars` |
| The conference year, the apply link, the past editions | `conference` |
| The Industry Day video and its poster frame | `industryDay` |
| The photo strip | `gallery` |

`src/content/types.ts` says what shape all of this has, which is where the
editor autocomplete comes from.

## Change the colours

**`src/styles/tokens.css`**, seven values, read off the posters. Tailwind reads them through
`tailwind.config.js`, so nothing is hardcoded anywhere else.

## Photos and video

Drop files into `public/`:

- `public/brand/`: `logo.png`, `hero.jpg`
- `public/gallery/`: the strip, plus one picture per pillar card.
  Landscape only: the strip crops to one shape and a portrait photo loses its head.
- `public/video/`: `industry-day.mp4` and `industry-day-poster.jpg`

The video starts muted, because no browser will autoplay sound. The button on
it turns the sound on, and that click is the viewer's own.

## Upcoming events

`scripts/fetch-luma.mjs` reads the Luma calendar's iCal feed and writes
`public/events.json`. It runs before every build, so the page carries a plain
list and calls nothing at runtime. Point it at the feed:

The chapter's calendar is already wired in. To point it somewhere else:

```sh
LUMA_ICS="https://api.lu.ma/ics/get?entity=calendar&id=..." npm run events
```

A calendar that is down writes an empty list, and the build carries on.
Rebuilding is what refreshes the events, so the deploy wants a scheduled run.

## Publishing

**Every push to `main` builds and deploys to GitHub Pages**, and a nightly run
refreshes the events.

The site is served from `/cegsc-hub/`, which is why paths out of `public/` go
through `asset()` in `src/lib/asset.ts`. Give the site a domain of its own and
`BASE=/ npm run build` is the only change.

## Stack

Vite, React, TypeScript, Tailwind. No component library and no router: one page.
