# Nina Zhao's portfolio

The source of [nrzhao4.github.io](https://nrzhao4.github.io). It is a React site, rendered to plain HTML at build time and hosted on GitHub Pages.

## Run it

You need Node 22.22 or newer.

```sh
npm install
npm run dev
```

## Change the content

| What                                      | Where                     |
| ----------------------------------------- | ------------------------- |
| Description, location and contact link    | `app/content/site.ts`     |
| About page                                | `app/content/about.ts`    |
| Work cards                                | `app/content/work.ts`     |
| Blog page                                 | `app/pages/blog/blog.tsx` |
| Colors, type sizes, spacing and motion    | `app/styles/tokens.css`   |
| Preview image shown when a link is shared | `public/share.jpg`        |

To add a photo to a card, put the file in `app/assets`, import it in the content file, and set `photo: { src: importedPhoto, alt: 'What the photo shows' }`. Resize it to about 1360 pixels wide and remove its location data first, because this repository is public.

Text in `[Square brackets]` is a placeholder. Visitors will see it as written, so replace it when the real text is ready.

## Where things are

```
app/
  components/   Menu, heading, turning card, card grid, chevron and crayon marks
  content/      The words and photos, separate from the layout
  pages/        One folder per page
  styles/       Design tokens and base styles
tests/
  unit/         Component and content tests (Vitest)
  e2e/          Whole-page tests, including accessibility (Playwright)
```

Each component keeps its styles in a CSS Module beside it. Shared values come from `tokens.css`, and Stylelint rejects colors written anywhere else.

## Check it

```sh
npm run check       # formatting, linting, types and unit tests
npm run build       # writes the site to build/client
npm run preview     # serves the build the way GitHub Pages does
npm run test:e2e    # browser tests, run after a build
```

The first time, run `npx playwright install` to get the test browsers.

## Publish it

Every pull request runs all the checks. Merging to `main` runs them again, then publishes the site.

This needs one setting: in the repository, open Settings, then Pages, and set Source to **GitHub Actions**.
