# The Board Experience (theboardworkshop.com)

Astro rebuild of the Square Online site.

## Setup
    npm install
    npm run fetch-images   # pulls current photos from Square's CDN into public/images (do this before Square is cancelled)
    npm run dev

Until `fetch-images` runs, pages load images straight from Square's CDN.

## Where things live
- Copy and FAQs: `src/data/site.ts`, pages in `src/pages/`
- Blog posts: `src/content/blog/*.md` (add a new .md file to publish)
- Image manifest: `src/data/images.json`
- Photo slots for new photos: search `PhotoSlot` (home page gallery)
- Old Square URLs: `public/_redirects` (Netlify 301s)
- Quote form: `src/components/QuoteForm.astro` (Netlify Forms, name "quote", redirects to /thanks)

## Deploys
Netlify (free plan) only builds commits authored by the theboardworkshop GitHub account. In this repo, set: git config user.email theboardworkshop@fauvedigital.com
Netlify also checks who pushed: a push made with eschapman's GitHub login is blocked even if the commit is authored as theboardworkshop.
