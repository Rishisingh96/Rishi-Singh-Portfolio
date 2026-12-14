# Portfolio Codebase & Content Audit (`PORTFOLIO_AUDIT.md`)

**Project:** `Rishi-Singh-Portfolio`  
**Audit Date:** December 13, 2026  
**Target Identity:** Rishi Singh — Full Stack Developer with AI (`Indore, Madhya Pradesh, India`)

> **Source Limitation Note:** `Rishi_Singh_NAI_Full stack with AI_Resume_2026.pdf` was not present inside the `Rishi-Singh-Portfolio` repository directory during inspection. Resume-derived facts in this audit come from the verified specifications supplied in the user prompt. Any resume fields not included in those specifications (e.g., exact GitHub/live links for newer projects, exact bullet phrasing, or additional certifications) are explicitly marked for user confirmation in `PROJECT_VERIFICATION.md`.

---

## 1. Existing Architecture & Stack Overview

| Area | Current Implementation | Status |
| :--- | :--- | :--- |
| Framework | React `18.3.1` + React DOM `18.3.1` | Keep |
| Build Tool | Vite `6.0.5` + `@vitejs/plugin-react` `4.3.4` | Keep |
| Styling | Tailwind CSS `3.4.17` + PostCSS `8.5.1` + Autoprefixer `10.4.20` | Keep |
| Linting | ESLint `9.17.0` (flat config in `eslint.config.js`) | Keep (`node_modules` not installed locally) |
| Libraries | `@emailjs/browser`, `react-icons`, `react-parallax-tilt`, `react-toastify`, `react-typing-effect`, `react-router-dom` | `react-router-dom` is installed but unused; `prop-types` is imported in `BlurBlob.jsx` without being listed in `package.json` |
| Data Layer | Monolithic `src/constants.js` (243 lines) | Needs modularization into `src/data/*` |

---

## 2. Detailed Codebase Findings

### A. Broken, Misleading, or Incorrect Links
1. **Fake Live Demo Links (`src/constants.js`, `src/components/Work/Work.jsx`):** Every project in `constants.js` sets `webapp` to the exact same GitHub repository URL as `github`. In `Work.jsx`, clicking **"View Live"** opens the GitHub repository instead of a deployed application.
2. **Navbar Logo Anchor (`src/components/Navbar/Navbar.jsx` lines 59–69):** The `<a>` wrapping `name-tiger-logo.jpg` has `target="_blank" rel="noopener noreferrer"` but **no `href` attribute**, making it non-functional and invalid HTML semantics.
3. **Outdated Resume Links (`src/components/About/About.jsx` lines 49–72):** Two separate Google Drive buttons (`JAVA DOWNLOAD CV` and `MERN DOWNLOAD CV`) point to external Drive IDs rather than a unified Master Resume PDF.
4. **Template Branding in `README.md`:** `README.md` still belongs to the original template author (Tarun Kaushik), linking to `tarunkaushik.vercel.app`, `codingmastr/Tarun-s-Portfolio.git`, and a YouTube tutorial, and instructs running `npm start` (which does not exist in `package.json`).

### B. Unused Imports, Missing Dependencies & Dead Assets
1. **Missing `prop-types` Dependency (`src/components/BlurBlob.jsx` line 3):** `BlurBlob.jsx` imports `PropTypes from 'prop-types'`, which is **not** declared in `package.json` (nor in `package-lock.json` top-level dependencies). This is a build/runtime failure risk depending on hoisting.
2. **Unused `react-router-dom` Dependency (`package.json` line 18):** Installed (`^7.1.3`) but never imported anywhere in `src/`.
3. **Empty `src/App.css`:** Imported nowhere; 0 bytes.
4. **Unused Asset Imports in `src/constants.js`:** `constants.js` imports 16+ tech logos (`sassLogo`, `angularLogo`, `reduxLogo`, `nextjsLogo`, `gsapLogo`, `materialuiLogo`, `bootstrapLogo`, `firebaseLogo`, `cLogo`, `cppLogo`, `figmaLogo`, `netlifyLogo`, `postgreLogo`, `csharpLogo`) that are **never used** in `SkillsInfo`.
5. **Orphaned Assets on Disk:**
   - `src/assets/work_logo/EMS.png` (Employee Management System screenshot — unused)
   - `src/assets/work_logo/npm.png` (Screenshot of `cmtk-email-validator` by `codingmastr` — leftover from template)
   - `src/assets/company_logo/Universal-Information.png` (Universal Informatics logo — unused)
   - `public/vite.svg` (Default Vite logo — unused)
6. **Incorrect Logo Mappings (`src/constants.js`):**
   - `Docker (Basic)` uses `mc.png` (which is actually the MongoDB Compass leaf icon).
   - `AWS EC2 (Basic)` uses `vercel.png`.
   - `Spring Security`, `RESTful APIs`, `Spring AI`, and `Microservices` all reuse `springboot.png`.
   - Duplicate skill entry: `Node.js` appears in both `Backend` and `Languages & Tools`.

### C. UI, Layout & Responsive Issues
1. **Broken Timeline Spacing (`Experience.jsx` & `Education.jsx`):**
   - Both components render `<div className="... sm:ml-44 sm:mr-44 ml-8">` with `sm:max-w-md` inside `sm:justify-start` / `sm:justify-end`, which creates excessive horizontal margins (`11rem`) and squeezes cards on `sm`/`md` viewports.
   - The timeline node circle (`/* Timeline Circle */`) is commented out in both files, leaving a plain vertical white line passing behind or beside cards without node markers.
   - `Experience.jsx` line 44 has duplicate `shadow-2xl` and `shadow-[...]` classes.
2. **Horizontal Scroll / Decorative Overlay (`src/App.jsx`):**
   - Background grid `<div className="absolute inset-0 ...">` lacks `pointer-events-none` and outer wrapper lacks `overflow-x-hidden`.
3. **Empty Grade Rendering (`src/components/Education/Education.jsx` line 73):**
   - Renders `Grade: ` with a blank value for 12th education because `grade` is `""`.
4. **Image Aspect / Container Sizing (`Work.jsx` & `Education.jsx`):**
   - `Bazzaroapp.png` is a screenshot of a GitHub repo page rather than the live application UI.
   - `Work.jsx` modal image has no `max-h` constraint, so tall images can push modal action buttons off-screen on laptops/mobile.
5. **Hero Paragraph Typos & Positioning (`About.jsx` lines 42–47):**
   - Contains awkward spacing/grammar: `"Java Backend / Java Full Stack Developer/ MERN"`, `"React.js, TypeScript"`, `"Currentaly working on Microservice Project."`.
   - Outdated positioning focused primarily on Java Backend instead of **Full Stack Developer with AI**.

### D. Accessibility & Keyboard Interaction Issues
1. **Modal (`Work.jsx` lines 68–127):**
   - Missing `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
   - No `Escape` key handler to close modal.
   - No click-outside-to-close backdrop handler (and no `stopPropagation` on inner dialog).
   - No focus management when opening/closing the modal.
   - Close button (`×`) lacks an `aria-label`.
2. **Navbar (`Navbar.jsx`):**
   - Social links (`FaGithub`, `FaLinkedin`) have no `aria-label` attributes.
   - Mobile menu toggle uses clickable `<FiMenu>` / `<FiX>` icons directly instead of accessible `<button>` elements with `aria-expanded` and `aria-label`.
   - No `Escape` key handler to close the mobile drawer.
   - `activeSection` only updates on click, **not** when scrolling through sections.
   - `Navbar.jsx` hides the brand logo completely on mobile (`hidden md:flex`), leaving only the hamburger button on the left/right.
3. **Contact Form (`Contact.jsx`):**
   - Inputs lack `<label>` elements (relying solely on `placeholder`).
   - No loading state or disabled submit button while `emailjs.sendForm` is in flight (allows duplicate submissions).
   - No email format validation beyond native browser `type="email"`.
4. **Skills Tilt (`Skills.jsx`):**
   - Wrapping the entire skill badge grid in `<Tilt>` causes nested pointer/layout wobble and duplicates `key={category.title}` on both outer `<div>` and `<Tilt>`.

### E. SEO & Metadata Issues (`index.html`)
1. `<title>` is outdated: `Rishi Singh | Java Backend Developer`.
2. Favicon points to `./src/assets/profile2.png` with `type="image/svg+xml"` (wrong MIME type for PNG, and `./src/assets/...` path is unbundled relative asset syntax in Vite HTML).
3. Missing `<meta name="description">`, `<meta name="theme-color">`, and Open Graph / Twitter social metadata tags.

### F. Build & Lint Verification Status
- `node_modules` is **not** installed in the workspace (`Test-Path node_modules` returned `False`), so `npm run lint` failed with `'eslint' is not recognized`. Build and lint checks must be executed after `npm install`.
