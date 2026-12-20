# R. Divya — Portfolio

A responsive portfolio built with React, TypeScript, and Vite. Signal Studio pairs a bold dark canvas with electric lime, violet, and cyan accents, animated system visuals, and compact project storytelling.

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
- `src/components/` contains the navigation, sections, project cards, accessible detail dialogs, portfolio chat guide, and visual sketches.
- `src/data.ts` is the single source for the 11 GitHub projects, skill groups, and credentials.
- `src/styles.css` contains the design tokens, responsive layouts, and motion details.
- `public/assets/` contains the résumé and certificate PDFs.
- `.github/workflows/deploy.yml` builds pull requests and deploys the default branch to GitHub Pages.

## Project content

The home page leads with three featured GitHub projects. A project archive holds the other eight; together they represent all public project repositories on the GitHub profile, excluding this portfolio repository. Each project opens a colorful detail card with its scope, highlights, technology stack, and source repository. The portfolio guide provides quick answers from the page content.

Update project content in `src/data.ts`. Keep descriptions tied to the source repository and include numbers only when the linked project or professional profile supports them.

## GitHub Pages

Vite is configured for the repository URL path `/divya-portfolio/`. The workflow builds the site into `dist/` and publishes it through GitHub Pages. In repository Settings → Pages, choose GitHub Actions as the publishing source.
