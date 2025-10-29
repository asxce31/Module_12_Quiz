# Ugly UI Static Site (Prepared for GitHub Pages)

This repository contains a small static site that showcases an intentionally ugly UI and documents how to improve it.

## What's included
- `index.html` — main static page.
- `css/styles.css` — styling (intentionally tacky).
- `js/main.js` — JavaScript file with an intentional lint error (missing semicolon).
- `ugly-ui.png` — generated screenshot of an ugly UI.
- `.eslintrc.json` — ESLint configuration (requires semicolons).
- `package.json` — with an `lint` script.
- `.github/workflows/deploy.yml` — GitHub Actions workflow that runs lint and deploys to GitHub Pages.

## How this satisfies the assignment
1. **Static site** — HTML/CSS/JS ready to be published to GitHub Pages.
2. **Screenshot of ugly UI** — `ugly-ui.png` included.
3. **Improvement plan** — documented in the page content.
4. **Automated quality check** — ESLint run in GitHub Actions before deploy; main.js intentionally breaks the `semi` rule to test the gate.
5. **CI/CD workflow** — on push to `main`, workflow lints and, if successful, publishes to `gh-pages` branch.

## How to publish to GitHub Pages (steps you must run locally)
1. Create a **new public** repository on GitHub named `ugly-ui-static-site` (or whichever name you prefer).
2. Clone it locally:
   ```bash
   git clone https://github.com/<your-username>/ugly-ui-static-site.git
   cd ugly-ui-static-site
   ```
3. Copy the repository contents from this zip into the cloned folder (or move this folder into your repo).
4. Commit and push:
   ```bash
   git add .
   git commit -m "Initial site with ESLint quality gate (intentionally broken)"
   git push origin main
   ```
5. The GitHub Actions workflow will trigger on push to `main`. The `lint` job will run and should fail because `js/main.js` is missing a semicolon.
6. Fix the lint error locally (add the missing semicolon) and re-push to allow the `deploy` job to run. After deployment, GitHub Pages will serve the site from the `gh-pages` branch.

## LLM prompts used to create this repo
[
  "Create a small static site (HTML/CSS/JS) called 'Ugly UI Showcase' that includes a screenshot of a deliberately ugly UI and an explanation of how to improve it. Keep it simple and mobile responsive.",
  "Generate an intentionally ugly UI image programmatically (garish colors, misaligned buttons) sized 1280x720 to use as the 'ugly' screenshot.",
  "Create package.json and ESLint config that enforces semicolons and add an npm-lint script to run ESLint across js files.",
  "Write a GitHub Actions workflow that runs ESLint on push to main and only deploys to GitHub Pages if lint passes; use peaceiris/actions-gh-pages to publish the repository root to gh-pages branch.",
  "Intentionally break a JS rule (omit required semicolon) in main.js to cause the lint step to fail, demonstrating the quality gate."
]

## Notes and limitations
- I (this assistant) cannot create GitHub repositories or push to your GitHub account from this environment. Please follow the instructions above to publish the site and make the repo public.
- After you push and the workflow passes, enable GitHub Pages to serve from the `gh-pages` branch (Settings → Pages) or use the repository's Pages configuration if using the automatic publishing via actions-gh-pages.

