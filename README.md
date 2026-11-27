# Ankan Chakraborty — Editorial Portfolio

A Next.js portfolio built around the requested black / burgundy / white palette, using the two supplied photographs and the CV provided in the conversation.

## Design direction
- Black `#000000`, Burgundy `#6D011A`, White `#FFFFFF`
- Editorial typography, oversized type, restrained red accents
- Cinematic silhouette image in the hero and supplied portrait in the About section
- GSAP page-load headline entrance and pinned, sequential left-exit headline scroll choreography
- Selected projects, GitHub repository feed, skills, AI Lab, experience, education and contact
- Responsive layout with mobile navigation

## Tech stack
Next.js 15, React 19, TypeScript, SCSS, GSAP + ScrollTrigger, Framer Motion, Three.js via React Three Fiber, Drei, Anime.js (included for future micro-interactions), Locomotive Scroll, Lucide React.

## Run locally
Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
npm start
```

## Personal details and content
Most content is in `src/data/portfolio.ts`. Update:
- Email, phone, GitHub and resume path in `profile`
- Featured projects and repository links in `projects`
- Skills in `skills`
- Work experience in `experience`

The GitHub section fetches public repositories from `https://api.github.com/users/AnkanIT24/repos`. It falls back to the featured repository if the API is unavailable.

## Supplied assets
- `public/images/ankan-red-silhouette.jpg` — supplied red silhouette image
- `public/images/ankan-portrait.jpg` — supplied portrait
- `public/files/Ankan-Chakraborty-Resume.pdf` — supplied CV

## Important notes
- The portfolio is a complete frontend starter, not a deployed website.
- The reference URL could not be fetched by the browsing environment, so the additional screenshots were used as visual direction instead.
- The AI Lab is currently a portfolio showcase, not a live LLM chat product. It intentionally describes the skills and workflow without pretending an AI service is connected.
- Replace the Employee Management System and Lead Management System project links with public repository URLs if you want them clickable.
- Locomotive Scroll initializes on desktop; native scrolling remains available if the library cannot initialize.
- The 3D hero scene is an abstract burgundy centerpiece and orbital system. It is intentionally decorative and does not misrepresent brand logos.


## V5 hero scroll motion fix

The three hero headline masks (`BUILDING`, `DIGITAL`, `EXPERIENCES.`) now share one GSAP scrubbed timeline triggered by the hero heading. Each line moves left and fades in sequence as the user scrolls down; scrolling upward reverses the same timeline. The page-load entrance remains unchanged.
