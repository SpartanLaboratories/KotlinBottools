# Project website

The source of <https://spartanlaboratories.github.io/KotlinBottools/>, a static, dependency-free landing page for
BotTools. There is no build step and no site generator: the files in this directory are published as they are, with the
two additions below. This README is not published.

| File | What it is |
|---|---|
| `index.html` | The page: the library and its state, the six artifacts with their planned coordinates, the build status, the link to the API reference |
| `assets/styles.css`, `assets/site.js`, `assets/favicon.svg` | The stylesheet, the script (theme toggle, mobile nav) and the favicon, copied from WebTools' site so the organisation's sites match |
| `assets/brand/` | **Not committed here.** The Spartan Laboratories logo, copied from [`docs/brand/`](../docs/brand/) at publish time; that folder is the one home of the brand assets, shared with the Dokka theme |
| `404.html` | Not-found page, copied from WebTools' site and retitled; its paths are absolute (`/KotlinBottools/...`) because GitHub serves it from any depth |
| `robots.txt`, `sitemap.xml` | Crawler hints |

## How it is published

The GitHub Pages workflow, `.github/workflows/pages.yml`, runs on every push to `main`. It generates the aggregated API
reference (`./gradlew dokkaGeneratePublicationHtml`), copies this directory to the site root, `docs/brand/` to
`assets/brand/` and `build/dokka/html` to `api/`, adds `.nojekyll`, and deploys the result. So `/` is this page and `/api/`
is the API reference.

## Working on it locally

Any static file server will do, as the page uses relative paths. Assemble a copy outside this directory, so that the
brand assets are not added here:

```bash
rm -rf /tmp/bottools-site && cp -r website /tmp/bottools-site
mkdir -p /tmp/bottools-site/assets/brand && cp -r docs/brand/. /tmp/bottools-site/assets/brand/
python3 -m http.server 8000 --directory /tmp/bottools-site
# then open http://localhost:8000/
```
