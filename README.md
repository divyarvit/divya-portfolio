# R. Divya — Portfolio

A responsive portfolio built with React, TypeScript, and Vite. Signal Studio gives the site a bold dark canvas, electric lime and violet accents, a connected AI/data visual, and restrained motion.

## Run locally

Install packages and start the development server:

~~~sh
npm install
npm run dev
~~~

On Windows PowerShell, if your execution policy blocks `npm.ps1`, use the command shim:

~~~powershell
npm.cmd install
npm.cmd run dev
~~~

Create a production build with:

~~~sh
npm run build
npm run preview
~~~

## Project layout

- `src/App.tsx` composes the page sections and project filters.
- `src/components/` contains the reusable navigation, sections, project cards, accessible project detail dialogs, and visual sketches.
- `src/data.ts` is the single source for the 11 GitHub projects, skill groups, and credentials.
- `src/styles.css` contains the design tokens, responsive layouts, and motion details.
- `public/assets/` contains the résumé and certificate PDFs.
- `.github/workflows/deploy.yml` builds pull requests and deploys the default branch to GitHub Pages.

## Project content

The Projects section includes every public project repository on the GitHub profile, excluding this portfolio repository. Four case studies appear first; the remaining builds are grouped below. Each project opens a detail panel with its scope, implementation notes, technology stack, and source repository.

Update project content in `src/data.ts`. Keep descriptions tied to the source repository and include numbers only when the linked project or professional profile supports them.

## GitHub Pages

Vite is configured for the repository URL path `/divya-portfolio/`. The workflow builds the site into `dist/` and publishes it through GitHub Pages. In repository Settings → Pages, choose GitHub Actions as the publishing source.
