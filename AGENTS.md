# AGENTS

## Repository Overview

This workspace contains a minimal portfolio website built with Next.js (App Router), TypeScript, and Tailwind CSS.

Key features:
- Static portfolio template with placeholder content
- App Router-based pages in `app/`
- Reusable UI components under `components/`
- Tailwind CSS styling configured in `tailwind.config.js`
- TypeScript support with `tsconfig.json`

## Project Structure

Root files:
- `package.json` — npm scripts and dependencies
- `next.config.js` — Next.js configuration
- `tsconfig.json` — TypeScript configuration
- `postcss.config.js` — PostCSS configuration
- `tailwind.config.js` — Tailwind setup
- `README.md` — basic project description
- `AGENTS.md` — workspace agent and diagnostics documentation

Application structure:
- `app/layout.tsx` — global layout and metadata
- `app/page.tsx` — home page
- `app/about/page.tsx` — about page
- `app/projects/page.tsx` — projects page

UI components:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `components/Button.tsx`
- `components/NewsletterForm.tsx`
- `components/ProjectCard.tsx`
- `components/SectionHeading.tsx`
- `components/TimelineItem.tsx`

Styles:
- `styles/globals.css` — global Tailwind and custom styles

## Development Workflow

Commands:
- Install dependencies
  ```bash
  npm install
  ```
- Run development server
  ```bash
  npm run dev
  ```
- Build for production
  ```bash
  npm run build
  ```
- Start production server
  ```bash
  npm start
  ```
- Run linting
  ```bash
  npm run lint
  ```

Dependencies:
- `next` — latest Next.js
- `react` and `react-dom` — latest React

Dev dependencies:
- `typescript`
- `@types/node`
- `@types/react`
- `tailwindcss`
- `postcss`
- `autoprefixer`

## Known Issue / Diagnostics

### Git command not recognized

If `git` is unavailable in PowerShell, the error will look like:

```powershell
git : The term 'git' is not recognized as the name of a cmdlet, function, script file, or operable program.
```

Resolution:
1. Install Git for Windows from https://git-scm.com/download/win
2. During install, choose to add Git to the system `PATH`
3. Close and reopen PowerShell
4. Verify with:

```powershell
git --version
```

If Git is already installed:
1. Run:

```powershell
where.exe git
```

2. If it does not return a path, add Git's install directory to the system `PATH`.

## Notes for Agents

- Use `package.json` scripts for local development and production build flows.
- Keep placeholder content in the portfolio pages until the user requests customization.
- Preserve the App Router structure when editing page routes.
- The repository is intentionally minimal and optimized for static deployment.
