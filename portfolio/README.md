# Portfolio site

A static site built with [Astro](https://astro.build). No CMS and no tracking.

```
npm install
npm run dev       # local preview
npm run build     # finished site in dist/
```

## Before you publish

1. Open `src/config/site.ts` and add `email` and `linkedin`. Empty links are not shown.
2. Build with your address: `SITE_URL=https://your-domain.com npm run build`. This turns on canonical links, share images and `sitemap.xml`.
3. Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages). For a host that builds from GitHub, set the folder to `portfolio`, the command to `npm run build` and the output to `dist`.

## Add a project

1. Put images in `src/assets/<project>/`.
2. Add an entry to `src/content/projects.ts`. The hero strip and the "next project" links read from it.
3. Copy the page in `src/pages/` that is closest in character and rename it to the project's slug.
4. For a scene on the homepage, add a component to `src/components/home/` and place it in `src/pages/index.astro`.

`Pic`, `Line`, `Facts`, `Swatches` and `Next` are shared. Everything else on a case page is meant to be specific to that project.

## Replace an image

Save the new file over the old one, with the same name. Sizes and WebP versions are made at build time. The Formerly, Half Past and AVERN images are small copies (about 690 px or less) and should be replaced with originals. The build will use the extra resolution where a page asks for it.

## Type

Piazzolla, SIL Open Font License (`public/fonts/OFL.txt`).
