# Implementation Plan (`IMPLEMENTATION_PLAN.md`)

**Objective:** Upgrade `Rishi-Singh-Portfolio` to reflect Rishi Singh's **Full Stack Developer with AI** profile while keeping React 18 + Vite 6 + Tailwind CSS 3, EmailJS, and existing useful components intact.

---

## 1. Existing vs. Proposed Structure

### Existing Structure
```text
├── index.html
├── package.json
├── README.md
├── public/vite.svg
└── src/
    ├── App.jsx
    ├── App.css (empty)
    ├── constants.js (monolithic data + unused imports)
    ├── index.css
    ├── main.jsx
    ├── assets/ (company_logo, education_logo, tech_logo, work_logo, profile2.png, name-tiger-logo.jpg)
    └── components/
        ├── BlurBlob.jsx
        ├── About/About.jsx
        ├── Certificates/Certificates.jsx
        ├── Contact/Contact.jsx
        ├── Education/Education.jsx
        ├── Experience/Experience.jsx
        ├── Footer/Footer.jsx
        ├── Navbar/Navbar.jsx
        ├── Skills/Skills.jsx
        └── Work/Work.jsx
```

### Proposed Structure
```text
├── index.html                        (updated title, SEO/OG metadata, valid favicon)
├── package.json                      (unchanged versions; prop-types note documented)
├── README.md                         (rewritten for Rishi Singh portfolio)
├── public/
│   ├── vite.svg
│   └── resume/                       (directory for Master Resume PDF placement)
└── src/
    ├── App.jsx                       (clean layout + pointer-events-none grid + overflow guard)
    ├── index.css                     (dark theme defaults, scrollbar, focus styles)
    ├── main.jsx
    ├── data/
    │   ├── profile.js                (identity, summary, typing roles, social & configurable resume path)
    │   ├── skills.js                 (7 categories, verified assets + react-icons fallback metadata)
    │   ├── experience.js             (Webix Infotech, Ypsilon IT Solutions, Zidio Development)
    │   ├── projects.js               (prioritized 11 projects with verified links & rich modal fields)
    │   ├── education.js              (updated MCA 7.9 CGPA, BCA 71%, 12th)
    │   └── certifications.js         (verified certifications & training)
    └── components/                   (upgraded accessible, responsive UI components)
```

---

## 2. File-by-File Change Plan

### Files to Create
- `src/data/profile.js`
- `src/data/skills.js`
- `src/data/experience.js`
- `src/data/projects.js`
- `src/data/education.js`
- `src/data/certifications.js`
- `public/resume/.gitkeep` (directory marker; no fake PDF created)

### Files to Modify
- `index.html`: Update title to `Rishi Singh | Full Stack Developer with AI`, fix favicon link to actual PNG asset, add description, theme-color, Open Graph, and Twitter tags.
- `README.md`: Remove Tarun Kaushik template branding; document overview, stack, folder structure, `package.json` scripts, resume setup, and Vercel deployment.
- `src/App.jsx`: Add `overflow-x-hidden` on root container and `pointer-events-none` on decorative background grid.
- `src/components/BlurBlob.jsx`: Remove unused `prop-types` import (which was missing from `package.json`) and add default parameter values.
- `src/components/Navbar/Navbar.jsx`: Fix broken logo `<a>` tag (scroll to `#about`), add IntersectionObserver scroll-spy for active section highlighting, add Escape key + click-outside handling for mobile menu, add accessible `<button>` controls and `aria-label`s.
- `src/components/About/About.jsx`: Update professional title, typing roles, natural full-stack + AI summary, single **Download Master Resume** button using `profile.resume`, and secondary CTA.
- `src/components/Skills/Skills.jsx`: Render 7 categorized skill cards with accurate PNG logos or consistent `react-icons` fallbacks, fix duplicate React key, and highlight `(Basic)` proficiency cleanly.
- `src/components/Experience/Experience.jsx`: Fix broken timeline margins/alignment, restore timeline indicators, add company logo fallback for Webix Infotech, and render structured achievement bullets + tech tags.
- `src/components/Work/Work.jsx`: Add category filter tabs, priority-ordered project cards, status badges (`In Progress` for Smart CCTV AI), clean preview fallback when screenshot is absent, and an accessible modal (`role="dialog"`, Escape, backdrop click, `stopPropagation`, focus management, conditional GitHub/Live buttons).
- `src/components/Education/Education.jsx`: Update MCA/BCA grades, remove "Pursuing", hide Grade when empty, and fix timeline layout.
- `src/components/Certificates/Certificates.jsx`: Update header subtitle and render verified certifications cleanly.
- `src/components/Contact/Contact.jsx`: Keep EmailJS configuration, add `<label>` elements, email validation, loading/disabled submit state, and toast feedback.
- `src/components/Footer/Footer.jsx`: Synchronize all section links including Contact, add `aria-label`s on social links.

### Files to Retain / Deprecate
- `src/constants.js`: Re-export from `src/data/*` (or keep clean) so no external import breaks; no assets deleted without user approval.

---

## 3. Testing & Verification Checklist
- [ ] Run `npm install` to restore `node_modules` locally.
- [ ] Run `npm run lint` and verify zero ESLint errors/warnings.
- [ ] Run `npm run build` and verify clean Vite production bundle.
- [ ] Verify Master Resume PDF download once `public/resume/Rishi_Singh_Resume_2026.pdf` is placed.
- [ ] Test Navbar scroll-spy, mobile menu toggle, and Escape key closing.
- [ ] Test Project filter tabs, modal open/close (button, Escape, backdrop click, inner click), and conditional GitHub/Live buttons.
- [ ] Test Contact form validation, loading state, and EmailJS submission.
- [ ] Check responsive layouts at mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
