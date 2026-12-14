# Source-of-Truth Comparison (`CONTENT_COMPARISON.md`)

**Primary Source:** Latest Resume (`Rishi_Singh_NAI_Full stack with AI_Resume_2026.pdf` specifications provided by user)  
**Secondary Source:** Existing `Rishi-Singh-Portfolio` codebase (`src/constants.js`, `src/components/*`, `index.html`)

---

## 1. Identity & Positioning

| Field | A. Existing Portfolio | B. Latest Resume / Approved Spec | Status / Action |
| :--- | :--- | :--- | :--- |
| Name | Rishi Singh | Rishi Singh | Match |
| Primary Title | `Java Backend Developer` (`index.html`), typing: `Java Backend Developer`, `Full Stack Developer`, `MERN Developer` | **Full Stack Developer with AI** | **Outdated** — Update title, summary, and typing roles (`Full Stack Developer`, `MERN Stack Developer`, `Python FastAPI Developer`, `Java Spring Boot Developer`, `AI Application Developer`) |
| Location | Not shown | Indore, Madhya Pradesh, India | **Missing** — Add to profile/about/contact metadata |
| Resume Download | Two buttons: `JAVA DOWNLOAD CV` & `MERN DOWNLOAD CV` (Google Drive links) | Single **Download Master Resume** button | **Outdated** — Consolidate to single configurable path under `public/resume/` |
| GitHub | `https://github.com/Rishisingh96` | `https://github.com/Rishisingh96` | Match |
| LinkedIn | `https://www.linkedin.com/in/rishi-singh-in` | `https://www.linkedin.com/in/rishi-singh-in` | Match |
| Portfolio URL | Not referenced in code | `https://rishi-singh-portfolio.vercel.app` | **Missing** — Add to metadata / README |

---

## 2. Experience Comparison

| Entry | A. Existing Portfolio | B. Latest Resume / Approved Spec | Status / Action |
| :--- | :--- | :--- | :--- |
| **Webix Infotech** | Absent | **Full Stack Developer** (`March 2026 – December 2026`). MERN LMS, automotive client platform, Webix landing page, restaurant menu website, Mahabharat Path ePaper (Next.js + FastAPI), B2B Accounting Software, Client Battery Business Platform, DigiChakshu banking app, 33 financial calculators/tools, Digizone, location services, bulk upload modules. | **Missing** — Add as primary/most recent experience with structured achievement-oriented bullets |
| **Zidio Development Pvt. Ltd.** | `Java Full Stack Intern` (`May 2025 - Aug 2025`), Spring Boot & MySQL job portal APIs | **Absent from latest resume** | **Conflicting / Unverified** — Retain temporarily per instruction; flag role & dates for user confirmation |
| **Ypsilon IT Solutions Pvt. Ltd.** | `Trainee Software Developer` (`Aug 2024 - Feb 2025`), RoomUnity & Java Spring Boot | `Trainee Software Developer` (`August 2024 – February 2025`), RoomUnity, Spring Boot REST APIs, authentication, OAuth2, smart filtering | **Match** (normalize date format & refine bullets) |

---

## 3. Technical Skills Comparison

| Category | A. Existing Portfolio | B. Latest Resume / Approved Spec | Differences |
| :--- | :--- | :--- | :--- |
| Programming Languages | Java, Python, JavaScript (ES6+), TypeScript (split across Frontend & Languages) | **JavaScript, TypeScript, Python, Java** | Consolidate into dedicated category |
| Frontend | HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Tailwind CSS | **React.js, Next.js, Redux Toolkit, Zustand, TanStack Query, Tailwind CSS** | Add Next.js, Redux Toolkit, Zustand, TanStack Query; remove redundant HTML5/CSS3 or keep focus on modern ecosystem |
| Backend | Spring Boot, Spring Security, RESTful APIs, Node.js, Express.js, Microservices | **Node.js, Express.js, FastAPI, Spring Boot, REST APIs** | Add FastAPI; move security items to Security & Real-Time |
| Databases & ORM | MySQL, MongoDB | **MongoDB, PostgreSQL, MySQL, Prisma ORM, Mongoose** | Add PostgreSQL, Prisma ORM, Mongoose |
| AI & Automation | Spring AI (under Others) | **Gemini API, LangChain, LangGraph (Basic), n8n (Basic)** | Replace unverified `Spring AI` tag with verified AI stack & preserve `(Basic)` labels |
| Security & Real-Time | Spring Security (under Backend) | **JWT, OAuth2, Rate Limiting, Socket.IO** | New dedicated category |
| DevOps & Tools | Git, GitHub, Postman, VS Code, Docker (Basic), AWS EC2 (Basic), Node.js (duplicate) | **Git, GitHub, Docker, Jenkins, AWS EC2 (Basic), Swagger, Postman, JUnit** | Remove Node.js duplicate; add Jenkins, Swagger, JUnit; update Docker; fix wrong icons |

---

## 4. Projects Comparison

| Project | Existing Portfolio | Latest Resume / Webix | Status / Action |
| :--- | :--- | :--- | :--- |
| **SkillBridge LMS** | Absent | Latest Resume | **Add** (Rank #1) |
| **StudioNest** | Absent | Latest Resume | **Add** (Rank #2) |
| **Mahabharat Path ePaper** | Absent | Webix Project (Next.js + FastAPI) | **Add** (Rank #3) |
| **Battery Business Platform** | Absent | Webix Client Project | **Add** (Rank #4) |
| **DigiChakshu / Digital Sathi** | Absent | Webix Banking Application | **Add** (Rank #5) |
| **Smart CCTV AI** | Absent | Latest Resume (`In Progress`) | **Add** (Rank #6, mark `In Progress`) |
| **Smart Email Assistant** | Present (`github.com/Rishisingh96/Smart-Email-Assistant-App`) | Existing verified project | **Retain** (Rank #7, fix fake `webapp` link) |
| **RoomUnity** | Present (`github.com/Rishisingh96/RoomParterFinderApp`) | Existing verified project | **Retain** (Rank #8, fix fake `webapp` link) |
| **Bazaaro** | Present (`github.com/Rishisingh96/Bazaaro-app`) | Existing verified project | **Retain** (Rank #9, fix fake `webapp` link) |
| **Quiz Application** | Present (`github.com/Rishisingh96/Quiz-Application-Microservices-Project-`) | Existing verified project | **Retain** (Rank #10, fix fake `webapp` link) |
| **Electronic Store App** | Present (`github.com/Rishisingh96/Electronic-Store-App`) | Existing verified project | **Retain** (Rank #11, fix fake `webapp` link) |

> Note on **B2B Accounting Software** and smaller Webix deliverables (automotive client platform, Webix landing page, restaurant menu website, 33 financial calculators, Digizone/bulk upload): Represented cleanly inside **Webix Infotech** experience deliverables rather than inflating every feature into standalone cards, unless promoted later with dedicated screenshots/URLs.

---

## 5. Education & Certifications Comparison

### Education
- **MCA (SAGE University, Indore):** Existing says `Pursuing MCA`, `Sep 2024 - Jun 2026`, `7.75 CGPA`. Latest resume says **Completed June 2026**, **7.9 CGPA**. -> Update to `Completed` and `7.9 CGPA`.
- **BCA (Dr. Ram Manohar Lohia Avadh University, Ayodhya):** Existing says `Sep 2020 - May 2023`, `70.55%`. Latest resume says **May 2023**, **71%**. -> Update grade to `71%`.
- **12th (Unique Science Academy, Basti, UP):** Existing says `2020`, `grade: ""` (renders `Grade: `). -> Keep `2020` and hide grade when empty.
- **10th:** Absent in both -> Do not add without verified details.

### Certifications
- **Data Structures & Algorithms with Java – Apna College:** Present in existing (`Jan 2025 - Jun 2025`) and retained in latest resume.
- **Universal Informatics, Indore:** Existing says `Java Development Training (Aug 2024 - Oct 2024)`; latest update specifies `Full Stack Development Training – Universal Informatics`. -> Update title to `Full Stack Development Training` and confirm dates/scope with user.
- **Master Spring Boot With Real-Time Project – Learn Code With Durgesh:** Present in existing (`May 2024 - Nov 2024`). -> Retain as verified from existing source.
