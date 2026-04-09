# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Uni-ViGU is a static academic project page for the paper "Uni-ViGU: Towards Unified Video Generation and Understanding via A Diffusion-Based Video Generator". The website showcases an AI model that jointly generates both video and text from a single prompt using a diffusion-based approach.

## Repository Structure

- `index.html` - Main page containing all sections (abstract, method, demo, results, citation)
- `static/` - Directory containing all assets
  - `css/style.css` - All styles for the website
  - `js/main.js` - Core demo interactivity and page logic
  - `figures/` - Method pipeline figures (PDF and PNG versions)
  - `videos/demos/` - Demo video assets organized by example
    - Each demo folder (demo1, demo2, etc.) contains:
      - `prompt.txt` - The text prompt used for generation
      - `final.mp4` - The final generated video
      - `step_NNN_early/mid/late.jpg` - Montage frames showing generation progression
      - `step_NNN_generated_text.txt` - Generated text at each denoising step
  - `demos-manifest.json` - Auto-generated manifest of all demos
- `scripts/` - Utility scripts
  - `generate-demos-manifest.js` - Scans demos directory and generates the manifest JSON

## Common Commands

### Running Locally

Any static file server works. Choose one of these commands:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Generating the Demos Manifest

When adding or modifying demo entries:

```bash
node scripts/generate-demos-manifest.js
```

This will scan the `static/videos/demos/` directory and create/update the `static/demos-manifest.json` file, which is loaded by the JavaScript to configure the interactive demo.

## Architecture

The website is built with vanilla HTML, CSS, and JavaScript - no frameworks or build tools are required.

### Core Components

1. **Demo Viewer:**
   - The main interactive component allowing users to explore the model's denoising trajectory
   - Shows how both video and text evolve through the diffusion process
   - Includes a step slider to move through denoising states from pure noise to the final result
   - Displays a 3-frame montage (early, middle, late temporal frames) at each step

2. **Demo Loading System:**
   - Dynamically loads demo content from the manifest file
   - Each demo consists of a prompt, final video, and intermediary steps
   - Demos can be switched using tabs at the top of the demo section

### Adding Demo Content

1. Create a new folder in `static/videos/demos/` (e.g., `demo8/`)
2. Add required files:
   - `prompt.txt` - The generation prompt
   - `final.mp4` - The final generated video (832×480)
   - For each denoising step (e.g., 0, 10, 20...):
     - `step_000_early.jpg`, `step_000_mid.jpg`, `step_000_late.jpg` - Montage frames
     - `step_000_generated_text.txt` - Generated text at this step
3. Run the manifest generator script
4. Add a tab button in `index.html`:
   ```html
   <button class="demo-tab" data-demo="7">Example 8</button>
   ```

## Deployment

1. Push this repository to GitHub
2. Go to Settings → Pages
3. Set the source to the branch and folder containing `index.html` (usually `main` / `/ (root)`)
4. GitHub will serve the site at `https://<username>.github.io/<repo-name>/`

## Customization

Content placeholders in `index.html` can be found by searching for "PLACEHOLDER" (case-insensitive):

- Abstract text
- Results table
- Citation details
- Acknowledgements
- Links to paper PDF, GitHub repo, and model weights