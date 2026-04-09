# Uni-ViGU Project Page

Static academic project page for **Uni-ViGU: Towards Unified Video Generation and Understanding via A Diffusion-Based Video Generator**.

## Quick Start — Run Locally

Any static file server works. For example:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. Push this folder to the root of a GitHub repository (e.g., `uni-vigu-project-page`).
2. Go to **Settings → Pages**.
3. Set the source to the branch and folder containing `index.html` (usually `main` / `/ (root)`).
4. GitHub will serve the site at `https://<username>.github.io/<repo-name>/`.

No build step is required — the site is pure HTML/CSS/JS.

## Project Structure

```
.
├── index.html                  # Main page (all sections)
├── README.md                   # This file
├── static/
│   ├── css/
│   │   └── style.css           # All styles
│   ├── js/
│   │   └── main.js             # Demo interactivity & page logic
│   ├── figures/
│   │   ├── pipeline.pdf        # Method pipeline figure (original)
│   │   └── pipeline.png        # Method pipeline figure (rendered)
│   ├── images/
│   │   └── (teaser.png, ...)   # Place teaser & other figures here
│   └── videos/
│       └── demos/
│           └── demo1/
│               ├── final.mp4                    # Final generated video (832×480)
│               ├── step_000_early.jpg           # Montage: early frame at step 0
│               ├── step_000_mid.jpg             # Montage: middle frame at step 0
│               ├── step_000_late.jpg            # Montage: late frame at step 0
│               ├── step_010_early.jpg           # ... and so on for each step
│               └── ...
```

## Where to Place Demo Assets

### Step montage frames (preferred)

Each denoising step is visualized as a 3-frame montage — early, middle, and late temporal frames sampled from the intermediate video state. Place them as:

```
static/videos/demos/demo1/step_000_early.jpg
static/videos/demos/demo1/step_000_mid.jpg
static/videos/demos/demo1/step_000_late.jpg
```

Then enable in `static/js/main.js`:

```js
stepMontage: (step) => [
  `static/videos/demos/demo1/step_${String(step).padStart(3,'0')}_early.jpg`,
  `static/videos/demos/demo1/step_${String(step).padStart(3,'0')}_mid.jpg`,
  `static/videos/demos/demo1/step_${String(step).padStart(3,'0')}_late.jpg`,
],
```

### Single frame per step (fallback)

If montage frames are unavailable, use a single representative frame per step:

```
static/videos/demos/demo1/step_000.jpg
```

Enable with `stepFrame` instead of `stepMontage`:

```js
stepFrame: (step) => `static/videos/demos/demo1/step_${String(step).padStart(3,'0')}.jpg`,
```

### Final generated videos

Place the final 832×480 video in each demo folder:

```
static/videos/demos/demo1/final.mp4
```

Then set `finalVideo` in the demo config. The video will be displayed with native browser playback controls.

### Teaser / additional figures

Place images in `static/images/`. To use a teaser image, uncomment the `<img>` tag in `index.html` inside the teaser section.

## How to Add or Modify Demo Entries

Edit the `DEMOS` array at the top of `static/js/main.js`. Each entry:

```js
{
  prompt: "The text prompt used for generation.",
  totalSteps: 50,
  textSteps: [
    { step: 0,  text: "▒▓░ noisy intermediate state ░▓▒" },
    { step: 10, text: "Partially resolved text at step 10..." },
    { step: 49, text: "Final clean text at step 49." },
  ],
  finalVideo: "static/videos/demos/demoN/final.mp4",
  stepMontage: (step) => [
    `static/videos/demos/demoN/step_${String(step).padStart(3,'0')}_early.jpg`,
    `static/videos/demos/demoN/step_${String(step).padStart(3,'0')}_mid.jpg`,
    `static/videos/demos/demoN/step_${String(step).padStart(3,'0')}_late.jpg`,
  ],
  frameLabels: ["Early", "Middle", "Late"],
}
```

Then add a tab button in `index.html`:

```html
<button class="demo-tab" data-demo="3">Example 4</button>
```

## Replacing Placeholder Content

Search for `PLACEHOLDER` (case-insensitive) in `index.html` to find all spots where content should be replaced:

- **Abstract**: actual paper abstract
- **Results table**: real benchmark numbers
- **Qualitative examples**: real video/image assets
- **Citation**: correct arXiv ID
- **Acknowledgements**: actual funding and acknowledgements
- **Hero links**: real URLs for paper PDF, GitHub repo, model weights

## External Dependencies

- **Google Fonts** — Inter, JetBrains Mono (loaded from CDN)
- **Font Awesome 6** — icons (loaded from CDN)

No npm, no build tools, no frameworks. Everything is vanilla HTML/CSS/JS.
