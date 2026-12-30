# Umer Draz — Portfolio Website

A responsive React + Vite recreation of the supplied Umer Draz portfolio reference.

## Run locally

1. Install Node.js 20 or later.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite.
5. Run `npm run build` to create the production build in `dist/`.

## Free deployment

Recommended: Vercel (free Hobby plan) or Netlify (free plan).

- Create a free account.
- Import this project from a GitHub repository, or drag the generated `dist` folder to Netlify after running `npm run build`.
- Build command: `npm run build`
- Output directory: `dist`

The host will provide a free public URL. A custom domain is optional.

## Assets and notes

- Portraits and the redacted NineSol experience letter are included in `public/assets/`.
- Portfolio project covers are loaded from the original reference site's public project image URLs so the exact covers are retained. If that original host is ever removed, download those covers and replace the URLs in `src/main.jsx`.
- The contact form opens the visitor's email app with a prefilled message; it does not send mail through a backend.
- The CNIC number is masked in the public experience-letter image.
