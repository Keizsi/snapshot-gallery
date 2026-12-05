# Snapshot Gallery website

Plain HTML, CSS and JavaScript. No build step.

## Run locally
Open the folder in VS Code, install the "Live Server" extension, right-click `index.html` and choose **Open with Live Server**. (Double-clicking `index.html` also works.)

## Replace placeholders
1. **Photos:** overwrite the files in `images/` using the SAME file names (e.g. `images/wedding/wedding-1.jpg`). Also replace `background.jpg`, `photographer.jpg` and `logo.png`. To add photos, copy a `<figure>` in `portfolio.html`.
2. **Links and contacts:** in VS Code press Ctrl+Shift+H (find in files) and replace `YOUR_PAGE_USERNAME`, `YOUR_USERNAME`, `hello@yourdomain.com` and `+63 900 000 0000`.
3. **Packages:** edit prices, descriptions and inclusions in `services.html`. The inclusions are placeholders.
4. **About:** write your own bio in `about.html`.
5. **Colors and fonts:** edit the variables at the top of `css/style.css`.
6. **Testimonials:** add real client quotes only, in `index.html`.

## Booking form
Create a free form at formspree.io and replace `YOUR_FORM_ID` in `booking.html`. Until you do, the form shows a "not connected" message and sends nothing.

## Publish for free
- **GitHub Pages:** push this folder to a repo, then Settings > Pages > deploy from the main branch.
- **Netlify:** drag the folder onto app.netlify.com/drop.
Then set `og:image` in each page to a full https:// URL, and turn your site address into a QR code with any free QR generator.
