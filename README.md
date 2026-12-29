# Portfolio

A personal portfolio for AI/ML Engineer roles, built with Next.js, TypeScript and Tailwind CSS.

**Live site:** https://vaishnavi-nanaware.vercel.app

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

| Path                    | What it holds                                                 |
| ----------------------- | ------------------------------------------------------------- |
| `src/data/portfolio.ts` | All text and links. Start here to change the content.         |
| `src/app`               | The pages, link preview image, icons, sitemap and robots file |
| `src/components`        | Tiles, buttons, cards and the animated parts                  |
| `src/lib/mlScene.ts`    | The 3D scenes, drawn on a canvas without a library            |
| `public`                | Photo, project screenshot and résumé                          |

## Settings

`NEXT_PUBLIC_SITE_URL` is the public address of the site. It is only needed with a custom domain.
