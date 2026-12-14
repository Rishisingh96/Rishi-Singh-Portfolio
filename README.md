# Rishi Singh — Portfolio (`Full Stack Developer with AI`)

Personal developer portfolio for **Rishi Singh** (`Indore, Madhya Pradesh, India`), showcasing full-stack web applications, backend API systems, client platforms, and AI-integrated projects across React, Next.js, TypeScript, Node.js, Express, Python FastAPI, Java Spring Boot, PostgreSQL, MongoDB, Gemini API, and LangChain.

Live Portfolio: https://rishi-singh-portfolio.vercel.app

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3
- **UI & Utilities:** `react-icons`, `react-parallax-tilt`, `react-typing-effect`, `react-toastify`
- **Contact Form:** `@emailjs/browser`
- **Linting:** ESLint 9 (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Folder Structure

```text
Rishi-Singh-Portfolio/
├── index.html                  # HTML entry, SEO & Open Graph metadata
├── package.json                # Dependencies and npm scripts
├── tailwind.config.js          # Tailwind configuration & animations
├── vite.config.js              # Vite configuration
├── public/
│   ├── vite.svg
│   └── resume/                 # Place Rishi_Singh_Resume_2026.pdf here
└── src/
    ├── App.jsx                 # Main page composition
    ├── index.css               # Global styles & Tailwind layers
    ├── main.jsx                # React root mount
    ├── constants.js            # Backward-compatible re-exports from src/data/*
    ├── assets/                 # Logos, profile images, and project screenshots
    ├── data/
    │   ├── profile.js          # Identity, summary, typing roles, socials, resume config
    │   ├── skills.js           # Categorized technical skills
    │   ├── experience.js       # Professional experience timeline data
    │   ├── projects.js         # Prioritized projects, features, architecture & links
    │   ├── education.js        # Academic background
    │   └── certifications.js   # Verified trainings and certifications
    └── components/
        ├── BlurBlob.jsx
        ├── Navbar/Navbar.jsx
        ├── About/About.jsx
        ├── Skills/Skills.jsx
        ├── Experience/Experience.jsx
        ├── Work/Work.jsx
        ├── Education/Education.jsx
        ├── Certificates/Certificates.jsx
        ├── Contact/Contact.jsx
        └── Footer/Footer.jsx
```

---

## Resume Setup

The **Download Master Resume** button uses a single configurable path defined in `src/data/profile.js`:

```js
resume: {
  label: 'Download Master Resume',
  path: '/resume/Rishi_Singh_Full%20stack%20with%20AI_Resume_2026.pdf',
  fileName: 'Rishi_Singh_Full_stack_with_AI_Resume_2026.pdf',
}
```

Resume PDF location:

```text
public/resume/Rishi_Singh_Full stack with AI_Resume_2026.pdf
```

(Or update `profile.resume.path` and `profile.resume.fileName` in `src/data/profile.js` to match your filename.)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Run ESLint

```bash
npm run lint
```

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

---

## Deployment (Vercel)

1. Push the repository to GitHub (`https://github.com/Rishisingh96/Rishi-Singh-Portfolio`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Use the default Vite build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Ensure `public/resume/Rishi_Singh_Resume_2026.pdf` is committed before deploying so the resume download button resolves in production.
