# Nanchang Fireworks

GitHub Pages serves four language versions of ten pages. The English homepage is at `/`. Chinese, Spanish and French start at `/zh.html`, `/es.html` and `/fr.html`. The site uses static HTML, local fonts and native browser features. It needs no production server or package installation.

## Making changes

Edit the sources here and the assets in `assets/`. From the repository root, use Node.js 20 or newer.

```sh
node _src/build.mjs
node _src/check.mjs
git diff --check
```

Preview over local HTTP so the browser can load the optional light show module. Commit both source changes and the rebuilt output. GitHub Pages publishes `main` to [www.nanchangfireworks.com](https://www.nanchangfireworks.com/). Preserve `CNAME`, the verification text file for IndexNow and the original photo paths.

- `site.mjs` holds the URL map, localized labels, contact details and search descriptions. The order of localized values is English, Chinese, Spanish and French.
- `landing.mjs` contains the homepage and gallery. `factories.mjs` describes the Liuyang fireworks factory and the Nanjing show drone factory. `home.mjs` supplies shared figures and planning information. Other page modules cover the catalog, private labels, exports, light shows, company and contact pages.
- `components.mjs` builds navigation, shared photography and accessible dialogs. `head.mjs` adds canonical links, language alternatives, preview cards and structured data. `build.mjs` generates HTML, the sitemap and robots.txt. Rebuilding refreshes the content hashes of the stylesheet, client script and simulation module.
- `assets/site.js` and `assets/style.css` implement the layout and interactions. Factory links, product descriptions, navigation and contact links remain available without JavaScript. The inquiry form builds a draft in the visitor's mail app and also offers a copy option. There is no form submission endpoint or contact database. The only options carried in links are the topic, public category IDs and gallery filter.
- `assets/factory/sky.js` is an original 24-second browser animation. It is loaded when requested. Keep its simulation label separate from the performance gallery. Users can pause, replay or seek, and reduced-motion mode starts paused.

## Photography and artwork

- `photos.mjs` identifies the team's workshop, field and performance photos in `images/`. The gallery and image sitemap link to the originals. Use the same stem and aspect ratio in `assets/previews/` for thumbnails. Several large layouts also use a WebP version in `assets/factory/`. Keep photo captions, dimensions, and alternate text accurate in each language.
- `assets/factory/liuyang-commons-990.webp` is a resized and compressed regional archive image from 2010. [Liuyang-Firework production-China](https://commons.wikimedia.org/wiki/File:Liuyang-Firework_production-China_-_panoramio.jpg) by HALUK COMERTEL is licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Keep the linked attribution with the image. It illustrates regional heritage and does not depict our current premises.
- The cover visuals, studio product illustration and six effect illustrations in `assets/factory/` use AI-generated art. Drone illustrations reference original company photographs. The themed backgrounds and packaging concept in `assets/img/` are illustrations as well. Keep factual workshop, product and event photography identifiable.
- The site serves Space Grotesk and Barlow Condensed locally. Retain `Space-OFL.txt` and `Barlow-OFL.txt` with the fonts. The older Manrope assets also retain their license.

## Release checks

Check desktop and mobile in all four languages over HTTPS. Open both factory pages, exercise the split, switch the product views, test the preview and the gallery filter, and check that catalog selections and equipment inquiries reach the correct topic. Check `robots.txt`, `sitemap.xml` and a missing address. Verify the 404 page is excluded from search. To roll back an individual release, check for later work and revert the release commit on top of the current branch. Preserve the shared branch history.
