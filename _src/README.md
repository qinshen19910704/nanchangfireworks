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

## Interactive opening

`opening.mjs` supplies the localized landing scene and controls. `assets/opening/` contains the original animation and its local fallback images. The night skyline is an AI-generated illustration. The fireworks, flock and reflections are animated artwork, separate from the gallery of real events.

- `show.js` handles gestures, accessible controls and the animation clock. The default is silent playback. With reduced motion enabled, the first frame remains still until the visitor presses play. The clock pauses off screen and while a dialog is open.
- `remote.js` and `thread.js` draw to an offscreen canvas. `night.js` also runs directly when worker rendering is unavailable. `glow.js` provides WebGL 2 and Canvas 2D renderers. `bounds.js` sets the stage proportions. `flock.js` and `fire.js` define the three automatic formations and the light effects.
- `letters.js` samples the visitor’s local text into a point cloud. It stays in the tab and is never included in a request, URL or persistent storage. `card.js` runs on demand to save a 1200 × 1600 poster locally. Test both short and long text, including Chinese.
- `portrait.mjs` supplies the photo dialog. `studio.js` loads on demand and reads raster images supported by the browser. Its sample, `portrait.webp`, is an AI-generated fictional adult. A selection is kept in memory for editing until the visitor cancels or leaves the personalized display. Never send image contents, filenames, masks or light coordinates to a server. The poster is a new canvas export.
- `matte.js` runs the bundled person segmentation graph on a 256 × 256 thumbnail in a disposable worker. If it cannot recover a reliable silhouette, the full picture stays available. `print.js` samples luminance and depth. `cloud.js` draws one LED per light for preview, interactive flight and export. The count is a visualization, not a claim about equipment capacity.
- The unmodified [MediaPipe Selfie Segmentation general model](https://storage.googleapis.com/mediapipe-assets/selfie_segmentation.tflite) by Tingbo Hou, Siargy Pisarchyk and Karthik Raveendran (Google) is distributed under the Apache License, Version 2.0. Keep `assets/opening/mediapipe-license.txt` with `assets/opening/selfie.tflite`. See the [model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20MediaPipe%20Selfie%20Segmentation.pdf). The small inference reader is specific to this graph. Verify any graph change against `_src/check.mjs` and test on a portrait and on a landscape.
- For photo releases, exercise the file picker, drop, paste, keyboard framing, pinch, reset, comparison, all palettes, immersive tap and poster download. Check cancel, replacing an image while processing, repeated opening, unavailable segmentation, motion reduction and Canvas 2D fallback. Check the network log for static same-origin requests only.
- If the opening changes, regenerate the first frame at landscape, tablet and phone proportions. Keep social previews in `assets/brands/sky-*.jpg` at 1200 × 630. Exercise playback, pause, rotation, the name dialog, poster download, immersive mode, keyboard return and the static version without JavaScript.

## The two brands and the 3D showroom

The header, footer, company profile and icons use the original `images/logo.png` for After Dark Pyro. The original file is checksummed by `check.mjs`. The Nanjing Modern Drone wordmark and standalone symbol are separate outlined SVG files in `assets/brands/`. The company uses “Nanjing Modern Drone Manufacture” as the full display name for its show drone operation. Keep this wording in the factory descriptions, the two hero panels and the structured brand data.

The homepages and factory pages support `#drone-3d` and `#fireworks-3d` links. `experience.mjs` contains the localized showroom UI. All rendering code is in `assets/experience/`.

- `sculpt.js` creates a unitless display mesh inspired by the ECO aircraft photos. `air.js` and `bloom.js` draw the aircraft and animated light sculptures with WebGL 2. `software.js` provides a CPU rendering path if WebGL is unavailable. These visualizations illustrate appearance and have no engineering scale.
- `stage.js` handles the cover views, gestures and rendering lifecycle. `offload.js` and `worker.js` keep the brief homepage motion off the UI thread where supported. The pre-rendered covers remain visible before interactivity and when JavaScript is disabled. Never remove the workshop and event photographs or their captions.
- `room.js` runs the full-screen experience. Use the arrow keys, +, −, Home and Escape or the on-screen buttons. Drag to orbit and pinch to zoom. Reduced motion starts both modes paused.
- `capture.js` renders a branded image locally when requested. `codes.js` contains only QR matrices for the eight localized home links. If these URLs change, regenerate them from the four canonical home URLs with the two showroom fragments and error correction level Q. Test each exported JPEG by decoding the QR code. Each code opens the corresponding showroom in the visitor’s language. The exported image preserves the chosen view.

## Interior pages

- `exhibition.mjs` generates the opening compositions. The gallery uses original photography. Keep the illustration labels in `views.mjs` visible on pages with simulated imagery.
- `assets/views/inside.css` contains common interior rules. `assets/edition/posters.css` sets type, responsive framing, spreads and the enquiry layout. These files are excluded from the homepage.
- `assets/edition/reel.js` enables manual poster selection and the catalog list switch. The first scene and all product information are ordinary HTML. Alternate large pictures live in templates and load on selection. Controls accept arrow keys, Home and End.
- Each inner page has a 1200 × 630 JPEG in `assets/edition/share/`. Regenerate these localized covers when the corresponding art, names or contact details change. The JPEGs are for link previews and should stay out of the first-view download.
- The Liuyang brush lettering uses the two-character Ma Shan Zheng subset from Google Fonts. Retain the bundled OFL notice. The dragon, whale, wrapping print and seaborne cargo are AI-generated design concepts. The three constellation studies are procedural illustrations. The thumbnails of the assembly line, the field and the performances are derivatives of the original company photographs.
- Before publishing, test manual scene selection, the catalog list and grid, selections across languages, the two factory showrooms and the mobile enquiry flow. Verify 320, 390, 768, 820, 1366, 1440, 1920 and 2560 px widths with long translated headings.

## Photography and artwork

- `photos.mjs` identifies the team's workshop, field and performance photos in `images/`. The gallery and image sitemap link to the originals. Use the same stem and aspect ratio in `assets/previews/` for thumbnails. Several large layouts also use a WebP version in `assets/factory/`. Keep photo captions, dimensions, and alternate text accurate in each language.
- `assets/factory/liuyang-commons-990.webp` is a resized and compressed regional archive image from 2010. [Liuyang-Firework production-China](https://commons.wikimedia.org/wiki/File:Liuyang-Firework_production-China_-_panoramio.jpg) by HALUK COMERTEL is licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Keep the linked attribution with the image. It illustrates regional heritage and does not depict our current premises.
- The 3D cover images and social cards are local renders. The six effect illustrations and earlier cover images in `assets/factory/` use AI-generated artwork. The themed backgrounds and packaging concept in `assets/img/` are illustrations as well. Keep factual workshop, product and event photography identifiable.
- The site serves Space Grotesk and Barlow Condensed locally. Retain `Space-OFL.txt` and `Barlow-OFL.txt` with the fonts. The older Manrope assets also retain their license.

## Release checks

Check desktop and mobile in all four languages over HTTPS. Open both factory pages, exercise the split, switch the product views, test the preview and the gallery filter, and check that catalog selections and equipment inquiries reach the correct topic. Check `robots.txt`, `sitemap.xml` and a missing address. Verify the 404 page is excluded from search. To roll back an individual release, check for later work and revert the release commit on top of the current branch. Preserve the shared branch history.
