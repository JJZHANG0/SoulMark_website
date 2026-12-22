# INVERTER

Bilingual static site for [soulmark.cn](https://soulmark.cn/). GitHub Pages serves the root of `main`. The domain binding is in `CNAME`.

## Preview and update

Run `python3 -m http.server 8743 --bind 127.0.0.1` from the project root and open [the local preview](http://127.0.0.1:8743/). Use a local web server to support ES modules and the First Look question fetch.

Edit `src/shell.html` for shared navigation and `src/*.html` for page content. The format `[[English|简体中文]]` produces localized spans. Run `node scripts/render.mjs` and `node scripts/check.mjs` before committing the generated root pages. Node 20+ is sufficient. No package installation is necessary.

## Product experience

- `js/orbits.js` draws a custom WebGL orbital model over the existing campaign portrait. First Look uses a parametric torus knot. Both support a canvas fallback.
- `js/home.js` controls the screen tour, on-demand film, optional synthesized sound and visibility-based interactive scenes.
- `js/companion.js` draws the four modes and pointer-reactive character. `js/network.js` projects a draggable 3D network with sample contacts.
- `experience.html` uses the 10 bilingual prompts from the iOS app in `assets/questions.json`. Choices live in memory. A local letter is composed from the matching prewritten sentences and can be saved as a PNG. No account or AI request is required on the website.
- The app is presented as an iPhone prototype. When a public store link is available, update the app, plan and FAQ templates together.
- `product.html` and `checkout.html` preserve the old collection as a catalog and a non-transactional preview. No payment, credentials, address or order submission is involved.
- The English guide, brochure and film are in `assets/`. The self-hosted font licenses are in `assets/fonts/`.

## Release check

Check both languages, the full ten-question journey, PNG export, mobile navigation, paused motion, film playback and linked PDFs. Publish by fast-forwarding `main`. To revert a release, use a new Git revert commit and leave the custom domain intact.
