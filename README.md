# Muhammad Yousuf Siddiqui: portfolio

React, TypeScript, Tailwind CSS, Framer Motion, React Router (Vite).

    npm install
    npm run dev      # local preview
    npm run build    # finished site in dist/

## Edit the content

All text, projects, links and phone numbers are in `src/content.ts`.

- **Contact form:** messages go to your Formspree form. Change `formspree` in `src/content.ts` to use another form.
- **Portrait:** `public/images/portrait.webp` (960 x 1200) and `portrait-520.webp` (520 x 650).
- **Service photos:** the services page uses drawings. To show a photo instead, put it in `public/images/` and add `photo: 'images/name.webp'` to that service.
- **Project films and long pictures:** `film` plays a silent film from `public/films/`; `tall: true` uses `name-tall.webp` (900px wide, the whole page).
- **Project screenshots:** each project needs `name.webp` and a 720px wide `name-720.webp` in `public/images/`.

## Your own domain

If you move to your own domain, write it in `.env.production` (`VITE_SITE_URL=https://your-domain.com`). Social sharing previews need it.

## Publish

- **Cloudflare:** live at https://yousuf-portfolio.myswork14.workers.dev. To update it, run `npm run build`, then `npx wrangler deploy`. Settings are in `wrangler.jsonc`.
- **Vercel:** import the repository. `vercel.json` handles page addresses.

Fonts (Anton, Bricolage Grotesque, JetBrains Mono) are included and use the SIL Open Font License.
