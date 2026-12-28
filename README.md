# Jay & Kia — Another Chapter of Us

A static, mobile-friendly romantic website made for GitHub Pages.

## Included
- Animated starry background and responsive layout
- Click-to-open New Year letter
- Live relationship counter from 15 August 2025
- Relationship timeline
- Photo gallery with full-screen lightbox
- Interactive love notes, hug messages and reminders
- All 18 selected personal photos included in `assets/images/`

## Preview locally
Open `index.html` in a browser. For best results, use VS Code with the Live Server extension.

## Publish on GitHub Pages
1. Create a new **public** GitHub repository (or use an existing one).
2. Upload **all files and folders** from this ZIP. Make sure `index.html` is at the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish and open the URL shown in the Pages section.

## Important privacy note
This is a static GitHub Pages website. The New Year letter is revealed by an animation, but it is not secret: someone with the site URL and basic browser tools could view the page source/assets. Do not put passwords, private contact details, or anything highly sensitive here. For genuine private access, a secure backend/authentication layer would be needed later.

## Editing the message
Open `index.html` and find the `<article class="letter-card">` section. Edit the paragraphs inside it.

## Adding or replacing photos
Put new image files in `assets/images/`, then add their paths and captions to the `galleryItems` array in `script.js`. The hero image is currently `assets/images/08-us-selfie.jpg`.
