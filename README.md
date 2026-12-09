# Shaik Abdul Bari – Portfolio

Personal portfolio built with **Next.js (App Router) + TypeScript**, exported as a static site for GitHub Pages.

## Run it locally

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out (uses the /shaikAbdul base path)
npm run typecheck  # TypeScript check
```

## Where things live

| To change…                         | Edit                                  |
| ---------------------------------- | ------------------------------------- |
| Name, contact links, stats, About  | `src/data/profile.ts`                 |
| Career journey steps               | `src/data/journey.ts`                 |
| AI Focus cards & pipeline          | `src/data/aiFocus.ts`                 |
| Skills (marquees + groups)         | `src/data/skills.ts`                  |
| Work experience                    | `src/data/experience.ts`              |
| Projects slider                    | `src/data/projects.ts`                |
| Profile photo                      | `src/assets/passport.jpg`             |
| Resume PDF                         | `public/Shaik_Abdul_Bari_Resume.pdf`  |
| Browser tab icon                   | `src/app/icon.png`                    |
| Colours / global styles            | `src/app/globals.css`                 |

Wrap words in `**double asterisks**` in the data files to make them **bold**.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: **GitHub repo → Settings → Pages → Source: "GitHub Actions"**.

The original static version (`index.html`, `style.css`) has been removed; it is still available in the git history on `main`.
