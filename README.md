# Yash Arya · Collecting Dots

[Live portfolio](https://yash-arya-portfolio-fawn.vercel.app/)

Yash’s portfolio brings together his work in AI operations, independent projects, hackathons, and community work. Seven dots travel through the experience timeline as you scroll, then gather again when you return to the top. Project images open beside the timeline, and the photo gallery supports hover, keyboard focus, and tap.

## Run it locally

Run `node server.mjs` and open [localhost:4182](http://localhost:4182/). The site is static and uses Node’s built-in HTTP server for local preview.

## Edit the portfolio

- `dist/content.mjs` contains the profile, experience, project copy, gallery captions, and contact links.
- `dist/intro.mjs` and `dist/yash.css` control the layout, type, badge, and timeline markers.
- `dist/collecting-dots.mjs` and `dist/project-previews.mjs` control the timeline and image interactions.
- `dist/assets/` and `dist/folio/memories/` contain the images and other site assets.

The portfolio is ready to import into Vercel. Its configuration serves `dist/` and rewrites the listed case-study URLs to the app. When adding a case study, update the timeline link and the case study in `dist/content.mjs`, then add its slug to the rewrite in `vercel.json`.

The YA wax seal was adapted from Xiaoyang Hu’s portfolio with permission.
