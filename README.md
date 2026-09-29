# Portfolio

Personal portfolio site for Marco Aichholzer, live at [aiche.dev](https://www.aiche.dev/).

A multi-page React app styled with **Nocturne**, a small custom design system: a
blue-grey ground, a blurple accent, square corners everywhere, and soft "fading
rule" dividers instead of solid borders. The landing page and the 404 page are
both styled as a fake terminal window — a `user@portfolio:~$` prompt, a blinking
cursor, and the name/"404" rendered as ASCII art. No backend, no CMS — everything
is static content and static assets, deployed as a plain build output.

## Pages

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Terminal-styled hero — `whoami` prompt, ASCII-art name banner, blinking cursor |
| `/about` | About | Profile photo beside a short bio |
| `/skills` | Skills | Grouped by category (languages, frontend, backend, databases, DevOps, embedded, testing, tools); each skill lists where it was used — School, Work, or Personal Projects — stacked under the skill name |
| `/projects` | Projects | Featured work with screenshot galleries (click-to-zoom lightbox) and technical write-ups: **MenuMate**, **Doorbell**, **Book of HTL**, and a **Homelab** write-up |
| `/experience` | Experience | Split into Work history and Education, including a diploma-thesis sub-entry |
| `/contact` | Contact | GitHub, LinkedIn, Instagram, and email as centered cards |
| `*` | 404 | Same terminal styling, with an ASCII-art "404" |

Footer (copyright line) renders only on the Contact page.

## Tech Stack

- **React 18** via Create React App (`react-scripts` 5)
- **react-router-dom** (`BrowserRouter`) for client-side routing
- **Phosphor Icons** (`@phosphor-icons/web`) for UI icons
- **Nocturne** — a small vendored design-system stylesheet (`src/nocturne.css`:
  color/spacing tokens plus `.btn`, `.card`, `.table`, etc.) with `App.css` layered
  on top for this site's specific layout and components
- No backend, no database, no build-time data fetching — content lives directly in
  the components

## Design

- Nocturne tokens: background `#161826`, surface `#232532`, text `#e9e9ed`, accent
  (blurple) `#9184d9`, with neutral/accent color ramps for everything else.
- **Inter** for all UI text; **JetBrains Mono** only inside the terminal hero/404.
- All corner radii forced to `0` — flat, square design, no rounded corners except
  a couple of deliberate exceptions (e.g. the circular-ish Contact card icons).
- "Fading rule" dividers: any freestanding line (navbar bottom edge, section-title
  underline, mobile-menu row separators, footer top edge) is a gradient that fades
  to transparent at each end instead of a solid border.
- Hero/404 terminal: square window-control dots, a darker terminal body than the
  page background for depth, and a blinking cursor exempted from
  `prefers-reduced-motion` (everything else on the site respects it).
- Buttons, cards, and tables use Nocturne's own `.btn`/`.card`/`.table` classes
  rather than one-off custom styles.

## Project Structure

```
Portfolio/
├── README.md
└── portfolio/              # the actual app — not the repo root
    ├── public/
    │   ├── .htaccess        # SPA fallback rewrite for Apache/cPanel hosting
    │   ├── index.html
    │   └── projects/        # screenshots used in the Projects page galleries
    └── src/
        ├── App.jsx           # routes
        ├── App.css           # this site's layout and components
        ├── Background.css    # html/body reset
        ├── nocturne.css       # vendored design-system tokens + base classes
        ├── index.js
        └── components/
            ├── Navbar.jsx
            ├── Hero.jsx
            ├── About.jsx
            ├── Skills.jsx
            ├── Projects.jsx
            ├── Experience.jsx
            ├── Contact.jsx
            ├── Footer.jsx
            ├── NotFound.jsx
            └── Lightbox.jsx
```

## Getting Started

1. Clone the repo

   ```bash
   git clone https://github.com/MarcoAiche/Portfolio.git
   cd Portfolio/portfolio
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the dev server

   ```bash
   npm start
   ```

   Runs at [http://localhost:3000](http://localhost:3000) with hot reload.

4. Build for production

   ```bash
   npm run build
   ```

   Outputs a static, deployable bundle to `portfolio/build/`.

## Deployment

The site is hosted on **Namecheap shared hosting (cPanel/Apache)**, not a Node
server — `npm run build` produces static files that get uploaded directly.

Because routing uses `BrowserRouter` (clean URLs like `/projects` instead of
`/#/projects`), Apache needs to be told to serve `index.html` for any path that
isn't a real file, otherwise refreshing on a route other than `/` returns a 404.
That's what `portfolio/public/.htaccess` does — it gets copied into `build/`
automatically and must be uploaded along with everything else.

To deploy:

1. `npm run build`
2. Upload the **contents** of `portfolio/build/` — including the hidden
   `.htaccess` file — into `public_html` (or the target directory) via cPanel's
   File Manager or FTP. Make sure your client shows hidden/dotfiles, or the
   `.htaccess` gets silently skipped and routing breaks on refresh.

## Live Demo

[https://www.aiche.dev/](https://www.aiche.dev/)
