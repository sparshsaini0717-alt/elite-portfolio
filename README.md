# Elite Senior Software Engineer Portfolio

An Awwwards-grade, production-ready developer portfolio website built with **React (Vite)**, **Tailwind CSS (v4)**, **Framer Motion**, and **Lucide React**.

Designed for senior software engineers, system architects, and tech leads who want a luxurious dark-theme aesthetic, smooth micro-interactions, interactive particle canvas, dynamic project case studies, and complete decoupling of personal data from UI components.

---

## 🌟 Key Features

- **Dark & Light Mode**: Seamless theme switching with smooth color transitions and persistence.
- **Glassmorphism & Aurora Glow Mesh**: Luxury dark aesthetics with ambient lighting, gradient typography, and depth shadows.
- **Interactive Canvas Particles**: High-performance background particle system that adjusts based on active theme.
- **Dynamic Typing Subtitle**: Configurable multi-title typing effect in the hero section.
- **Decoupled Data Architecture**: Personal data, projects, skills, education, experience, achievements, certifications, coding profiles, resume details, and contact info are isolated inside `src/data/`.
- **Flagship Projects Showcase**:
  - Live search input (title, tech stack, description)
  - Category filtering tabs
  - Sorting options (Featured, Newest, Highest Rated)
  - Full-screen Case Study modal overlay
- **Interactive Skill Matrix**: Progress bars, level badges, domain categories, and smooth animated cards.
- **Interactive Contact Form**: Real-time validation, interactive submit state, success toast notifications, and quick contact details.
- **In-Browser Resume Viewer**: Preview resume highlights with one-click PDF download & tab view.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## ⚙️ How to Personalize Your Portfolio

You do **NOT** need to edit any UI components to update your information. Simply edit the javascript configuration files in `src/data/`:

| File | Purpose |
| :--- | :--- |
| `src/data/profile.js` | Name, title, typed roles, avatar image, short bio, career objective, strengths, interests. |
| `src/data/projects.js` | Project catalog, tech stack tags, live demo links, github links, case study details, metrics. |
| `src/data/skills.js` | Categorized technical skills, proficiency percentages, experience level badges, and icons. |
| `src/data/education.js` | Academic degree history, university, CGPA, graduation dates, and key coursework. |
| `src/data/experience.js` | Work timeline, role titles, company details, key achievements, tech stack tags. |
| `src/data/certifications.js` | Professional credentials, issuers, verification URLs, badges, issue dates. |
| `src/data/achievements.js` | Hackathon wins, awards, competitive coding metrics, open-source highlights. |
| `src/data/codingProfiles.js` | Stats and links for GitHub, LinkedIn, LeetCode, HackerRank, CodeChef, Codeforces. |
| `src/data/resume.js` | Resume preview summary bullets, update date, and PDF download filename. |
| `src/data/socials.js` | Social channel links (GitHub, LinkedIn, Twitter/X, Email). |
| `src/data/contact.js` | Location, email, phone, availability status, form endpoints. |

### Replacing Your Profile Picture & Resume PDF
1. **Profile Photo**: Update `avatarUrl` in `src/data/profile.js` to point to your image URL or a local file placed in `public/`.
2. **Resume PDF**: Place your `resume.pdf` file directly inside the `public/` directory so the "Download Resume" button links directly to it.

---

## 📁 Project Structure

```
elite-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── resume.pdf
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── context/
    │   └── ThemeContext.jsx
    ├── data/
    │   ├── profile.js
    │   ├── projects.js
    │   ├── skills.js
    │   ├── education.js
    │   ├── experience.js
    │   ├── certifications.js
    │   ├── achievements.js
    │   ├── codingProfiles.js
    │   ├── resume.js
    │   ├── socials.js
    │   └── contact.js
    └── components/
        ├── layout/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── ScrollProgress.jsx
        │   └── CustomCursor.jsx
        ├── ui/
        │   ├── SectionHeader.jsx
        │   ├── GlassCard.jsx
        │   ├── Badge.jsx
        │   ├── Modal.jsx
        │   ├── SocialIcons.jsx
        │   └── ParticlesBackground.jsx
        └── sections/
            ├── Hero.jsx
            ├── About.jsx
            ├── Education.jsx
            ├── Skills.jsx
            ├── Projects.jsx
            ├── ProjectModal.jsx
            ├── Experience.jsx
            ├── Certifications.jsx
            ├── Achievements.jsx
            ├── CodingProfiles.jsx
            ├── Resume.jsx
            └── Contact.jsx
```

---

## 🔒 License & Future Scalability

This codebase is structured modularly. You can add unlimited projects, experience records, certifications, research papers, or blogs by extending the arrays inside `src/data/` without modifying any layout or React logic.
