# AOW-assesment

Updated **SkillKwiz** Next.js marketing and assessment portal created for the **AOW Information Technology** assessment.

- **Repository:** https://github.com/NeethishS/AOW-assesment
- **Live Demo:** Vercel URL will be added after deployment.

## Completed Fixes & Improvements

### Header, Branding & Navigation
- Cropped the original Turbologo vector asset into `public/images/logo.svg` (`viewBox="13 206 459 125"`), preserving the exact brand colors (`#ff9d00`, `#48caed`, `#f73c5c`, `#2a8bea`, `#69226F`, `#000000`, opacity `1`).
- Rendered the logo inside a crisp white rounded badge in the sticky header (`components/site-header.tsx`) so it remains clearly visible across all pages on desktop and mobile.
- Configured `/images/logo.svg` as the app favicon (`icon`, `shortcut`, `apple`) in `app/layout.tsx`.
- Converted the header to in-flow `sticky top-0` positioning to prevent hero banners and subpage content from intersecting behind the navbar.

### Home Page Hero & Feature Carousel (`/`)
- Matched the top dark-blue video hero (`app/page.tsx`) to the reference design with rounded `rounded-3xl` edges, `banner_video.mp4`, `home_globe.gif`, overlapping `call-center.png` figures, and the angled orange chevron banner (*SkillKwiz – Verified Skills, Simplified Hiring*).
- Fixed the 4-slide carousel (`components/letter-carousel.tsx`) featuring **Skill Assessment**, **Quiz Excellence**, **Learning Journey**, and **Hiring Simplified**:
  - Top-aligned slide headings strictly above each unclipped image (`object-contain`).
  - Centered navigation arrows (`<` / `>`) close to the slide stage.
  - Visible dot indicators on white backgrounds.
  - Continuous auto-advance (`3.5s` interval) plus `ArrowLeft` / `ArrowRight` keyboard navigation.
- Optimized the oversized carousel JPEG assets from ~5.8 MB down to **388.9 KB** total.

### Home Sections & Animations (`/`)
- **Authenticate Skills, Simplify Hiring** (`components/authenticate-skills-section.tsx`): Two-row reference layout with scroll-reveal animations, floating single cards on Row 1, and crossed X-fan card stacks on Row 2 with hover widening.
- **Why Choose SkillKwiz?** (`components/why-choose-section.tsx`): Replaced overlapping rotated cards with a clean 3-column grid (`grid-cols-1 md:grid-cols-3 gap-6`), full-bleed blue banner background (no empty white middle gap), centered `home_globe.gif`, staggered scroll-reveal, and hover lift/scale transitions.
- **What Our Clients Say** (`components/testimonials-section.tsx`): Added the subtle `TESTIMONIALS` watermark, eliminated the initial SSR hydration flash by computing visible cards synchronously during render, and hid side cards cleanly on mobile.
- **Sign In / Sign Up Section** (`components/login-section.tsx`): Replaced the left panel with the light-themed Skill Assessment Library illustration (`public/images/homepage/8.png`) and actual SVG icons from `public/images/homepage/`, added an inline **Sign In / Sign Up** switcher, pill-style inputs, and `ThankYouModal` feedback on submit.
- Reduced excessive vertical gaps across all Home page sections and footer.

### About, Services, Blog, Contact & Sales Pages
- **About Us (`/about`)**: Fixed visibility and smoothness of the hero globe GIF, Vision / Mission / Purpose cards, and floating Who We Are images; extracted a real `1920×1080` video thumbnail (`public/images/aboutpage/about_video_thumb.jpg`) from `about_video.mp4` replacing the placeholder image; wired the **Sign Up** CTA to `/services?mode=signup`.
- **Services (`/services`)**: Added a **Login / Sign Up** toggle with `?mode=signup` support, replaced missing `/images/background.png` with a lighter gradient over `services-bg.png`, replaced missing `/images/profile-pic.png` with `/images/homepage/5.png`, and added `ThankYouModal` on submit in `ScheduleAssessment` and `EmployerAssessmentRequest`.
- **Contact (`/contact`) & Sales (`/sales`)**: Created dedicated pages (fixing previously broken footer links), wired both forms to `ThankYouModal`, and linked sample report downloads.
- **Footer (`components/site-footer.tsx`)**: Updated dead links (`/resources` → `/blog`, `/investors` → `/about`).

### Smart Downloads, Toast Notifications & Accessible Modal
- Dynamic candidate report download in `components/employer-candidate-list.tsx`: Clicking **View Report** on any candidate card (including **K. Pradeep Kishor**) generates and downloads a styled, branded HTML report (`SkillKwiz-Report-<Candidate-Name>.html`) containing that candidate's name, company, skills, percentile score, and location.
- Added `public/sample-report.pdf` (and `public/dummy-report.pdf`) wired to password-help links (`Forgot Password?` / `Forget Password?`) and sample report links.
- Mounted bottom-right `sonner` `<Toaster />` notifications confirming file downloads.
- Built reusable `ThankYouModal` (`components/thank-you-modal.tsx`) supporting close button, backdrop click, and `Escape` key dismissal.

## Tech Stack
*(Versions from `package.json`)*
- **Framework:** Next.js `15.2.9` (App Router, Turbopack dev server)
- **UI Library:** React `^19` / React DOM `^19`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `^3.4.17` with `tailwindcss-animate` `^1.0.7`
- **Icons & Notifications:** `lucide-react` `^0.454.0`, `sonner` `^1.7.1`
- **UI Primitives:** Radix UI (`@radix-ui/*`), `class-variance-authority`, `clsx`, `tailwind-merge`

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm run start
```
