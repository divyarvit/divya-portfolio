# R. Divya — Portfolio

A responsive portfolio built with React, TypeScript, and Vite. Signal Studio pairs a midnight-blue canvas with cyan and ultraviolet glow, a layered animated hero, floating interface cards, and playful skill cards.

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
- `src/data.ts` is the single source for the 11 GitHub projects, grouped skill cards, and credentials.
- `src/styles.css` contains the design tokens, responsive layouts, and motion details.
- `public/assets/` contains the résumé and certificate PDFs.
- `.github/workflows/deploy.yml` builds pull requests and deploys the default branch to GitHub Pages.

## Project content

The home page leads with R. Divya's verified profile headline, an animated monogram illustration, and links to the projects, résumé, and GitHub. About, Skills, and Experience introduce the VIT Software Engineering degree, production SRE & DevOps work at CBRE, and an interest in MLOps, AI engineering, technology consulting, and product management. Consulting and management are presented as active learning areas.

Three GitHub projects are featured on the home page. A project archive holds the other eight; together they represent all public project repositories on the GitHub profile, excluding this portfolio repository. Each project opens a colorful detail card with its scope, highlights, technology stack, and source repository. The portfolio guide provides quick answers from the page content.

Experience is split into current CBRE work, Deloitte's Forage simulation, education, and visible certificate rows. The CBRE entry describes IFMHub production operations, SRE troubleshooting, automation/PoC work, and Dataiku MLOps based on Divya's description; no dates, metrics, or technology tools beyond Dataiku are inferred. The company-context link goes to CBRE's public technology overview.

Skills are grouped into software engineering, data and AI, computer science, SRE/DevOps/cloud, and consulting/product/project management. Each color-accented card includes a keyboard-accessible field-note popup with a short explanation of that focus area.

Update project content in `src/data.ts`. Keep descriptions tied to the source repository and include numbers only when the linked project or professional profile supports them.

## GitHub Pages

Vite is configured for the repository URL path `/divya-portfolio/`. The workflow builds the site into `dist/` and publishes it through GitHub Pages. In repository Settings → Pages, choose GitHub Actions as the publishing source.

