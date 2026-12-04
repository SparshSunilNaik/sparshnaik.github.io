# Sparsh Naik — Portfolio

Personal portfolio: React 19, TypeScript and Vite, deployed to GitHub Pages at
[sparshsunilnaik.tech](https://sparshsunilnaik.tech).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Where things live

| What | Where |
| --- | --- |
| All text, projects, links | `src/data/content.ts` |
| Point-cloud terrain behind the page | `src/components/PointCloud.tsx` |
| Music player | `src/music/` |
| Songs and playlist | `public/music/` (see its README) |
| Design tokens and base styles | `src/styles.css` |
| Section styles (reels, laurels, tickets, credits) | `src/film.css` |
| Portrait and avatar images | `public/img/` |

## Music

Drop audio files into `public/music/` and list them in `public/music/playlist.json`.
Only publish audio you own or have the rights to share.

## Deployment

Every push to `main` builds and publishes through `.github/workflows/deploy.yml`.
