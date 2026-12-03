# M Yasir Arafath Portfolio

Personal software engineering portfolio showcasing production web applications, frontend architecture, UI animation work, API tooling, and contact workflows at [mdyasir.me](https://mdyasir.me).

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, and Lenis. The page opens in a clean light theme with crimson, violet, sky, and emerald accents, then transitions into a dark slate palette as you scroll down into Contact and the footer.

## Sections Overview

- **Navigation (`Nav.tsx`)**: Desktop WebGL2 metaball pill navigation (`GooeyNav`) synced to active scroll sections, paired with a mobile slide drawer.
- **Hero (`Hero.tsx`)**: Stroke-drawn headline (`StrokeText`), shimmer text on my name (`ShinyText`), resume and project actions, and animated metrics (`CountUp`).
- **Selected Work (`Projects.tsx`)**: Sticky desktop scroll runway stepping through a 3D spring card stack (`CardSwap`) from project 1 to 7, plus a swipeable card carousel on mobile.
- **Work Experience (`Experience.tsx`)**: Ascending career timeline with a winding S-curve, moving indicator arrow, and 3D flip cards (`TiltedCard`) on desktop, paired with a compact tap-to-expand vertical rail on mobile.
- **Skills & Tools (`Capabilities.tsx`)**: Interactive stack switcher (`BounceCards` on desktop, animated icon grid on mobile) and a 4-pillar capability matrix covering Frontend Core, UI Systems, SEO/AEO/i18n, and Backend/Dev Tools.
- **About (`About.tsx`)**: Layered glass portrait frame with subtle desktop tilt and background overview from RGUKT Nuzvid (2024) through Trangla Innovations, KERO, and Valueleaf Ltd.
- **Contact & Footer (`BottomDarkSection.tsx`, `Contact.tsx`, `Footer.tsx`)**: Scroll-driven light-to-dark background shift wrapping a Nodemailer contact form, quick copy contact channels, and an interactive particle name banner (`ParticleText`).

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

Create a `.env.local` file in the project root to enable email delivery on `/api/contact`:

```env
EMAIL_USER=your_gmail_address
EMAIL_APP_PASSWORD=your_gmail_app_password
```

## Production Build

```bash
npm run lint
npx tsc --noEmit
npx next build --webpack
```

> Note: On Windows setups with pnpm/npm junction points under `.next/node_modules`, building with `--webpack` avoids Turbopack Windows symlink issues.

## Project Structure

```text
src/
  app/
    api/contact/route.ts    # Nodemailer contact endpoint
    globals.css             # Tailwind v4 theme variables and styles
    layout.tsx              # Fonts, SEO metadata, JSON-LD schema
    not-found.tsx           # Custom 404 page with FuzzyText
    page.tsx                # Section composition
  components/
    reactbits/              # Interactive UI components (GooeyNav, CardSwap, TiltedCard, ParticleText, etc.)
    About.tsx
    BottomDarkSection.tsx
    Capabilities.tsx
    Contact.tsx
    Experience.tsx
    Footer.tsx
    Hero.tsx
    Nav.tsx
    Projects.tsx
    SkillIcons.tsx
    SmoothScroll.tsx
  data/
    portfolio.ts            # Experience, projects, skills, and profile data
public/
  llms.txt                  # AI crawler summary
  robots.txt
  sitemap.xml
  image-sitemap.xml
```

Built by M Yasir Arafath ([mdyasir.me](https://mdyasir.me)).
