# Divya Ammulu — Portfolio

A responsive portfolio built with React, TypeScript, and Vite. The visual system is called Signal Studio: a connected map for AI, data, systems, and product work, with small motion details and a dark/light theme.

## Run locally

~~~sh
npm install
npm run dev
~~~

Create a production build with:

~~~sh
npm run build
npm run preview
~~~

## Project layout

- src/App.tsx composes the page; src/components/ contains the reusable sections and visuals.
- src/data.ts is the single source for project and certificate content.
- src/styles.css contains the design tokens, responsive styles, and motion.
- public/assets/ contains the résumé and certificate PDFs.
- .github/workflows/deploy.yml builds pull requests and deploys the default branch to GitHub Pages.

## Editing project content

Update a project in src/data.ts. Each project should have a working source or demo link, a concise explanation of the problem and implementation, and only include metrics that can be backed by the project itself.

## GitHub Pages

Vite is configured for the repository URL path /divya-portfolio/. The workflow builds the site into dist/ and publishes it through GitHub Pages. In repository Settings → Pages, choose GitHub Actions as the publishing source.

