# Soumi Biswas — Portfolio

A single-page portfolio built with React 18, Vite, Tailwind CSS 3, Framer Motion and Lucide icons. No backend.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ locally
```

`dist/` is plain static files, so you can deploy it to Netlify, Vercel, GitHub Pages or any static host.

## Where to edit your content

| What | File |
| --- | --- |
| Name, role, years of experience, headline, intro, email, LinkedIn, GitHub, about text, hobbies, contact copy | `src/data/profile.js` |
| Projects: text, "trusted with" + stakes, features, architecture, contribution, stack, screenshots, links | `src/data/projects.js` |
| Reference-check questions & answers, "How I work" principles, testimonials, references note | `src/data/trust.js` |
| Skill groups | `src/data/skills.js` |
| Work history (the `from` / `to` dates drive the live tenure bar) | `src/data/experience.js` |
| Résumé PDF | `public/resume.pdf` (currently a placeholder) |
| Project screenshots | `src/assets/projects/` (import them in `projects.js`) |
| Colours and fonts | `tailwind.config.js`, plus the Google Fonts link in `index.html` |

Search the project for `TODO` to find every placeholder.

### Notes

- **Links:** any project link left as `null` is not rendered, so no button ever leads nowhere. Set `profile.links.resume` to `null` to hide every résumé button.
- **Screenshots:** each project has an illustrated preview built in code. Set `image` on a project to use a real screenshot instead.
- **Skills:** a skill shows small project numbers when its name exactly matches an entry in a project's `stack`.
- **Key ring (hero):** one key per project, coloured by the project's `accent`. Clicking a key opens its case study.
- **Reference check:** answers and proofs come from `trust.js`. Only write what's true, because visitors can copy it into their hiring notes.
- **Testimonials:** the section stays hidden until you add a real quote to `testimonials`.
- **Contact form:** it only opens the visitor's email app with the message filled in. Nothing is sent from the site.
- **Motion:** animations are reduced automatically when the visitor's OS has "reduce motion" turned on.
