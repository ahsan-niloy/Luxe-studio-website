# Luxe Studios website

Static Astro site. Design rules are in `DESIGN.md`.

    npm install
    npm run dev       # local preview
    npm run build     # output in dist/

## Editing
- Business details, WhatsApp number, menu: `src/data/site.js`
- FAQ, services, starting prices, testimonials: `src/data/content.js`
- Galleries: `src/data/galleries.js`, photos in `src/assets/galleries/<slug>/`

## Deploying (Hostinger)
Upload the contents of `dist/`, including the hidden `.htaccess` file.
`api/inquiry.php` emails the form to the studio. Create an `info@luxestudios.ca`
mailbox (or change `FROM` in that file), then send a test from the live site.

Videos in `public/video/` are too large for git and are not committed. Keep a copy, and upload them with `dist/`.
