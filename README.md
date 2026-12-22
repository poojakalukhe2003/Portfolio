# 🌐 Pooja Kalukhe — Developer Portfolio

A modern, interactive, and responsive software developer portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## 🚀 Live Demo

🔗 https://portfolio-weld-eight-xj9auzjwbi.vercel.app

---

## ✨ Features

- **Dual Studio Theme**: Switch smoothly between **Obsidian Dark** and **Warm Paper Light** modes with persisted theme preference.
- **Interactive Hero Workbench**: Tabbed developer studio card (`developer.ts`, `deployments.json`, `experience.log`) with 3D pointer tilt, quick email copy, and live Vercel deployment links.
- **Quick Command Palette (`⌘K` / `Ctrl+K`)**: Keyboard-accessible launcher to jump between sections, open live demos, switch themes, or access Resume, GitHub, and LinkedIn.
- **Sticky Navigation & Scroll Progress**: Responsive sticky navbar, mobile drawer, top scroll progress indicator, and Back-to-Top button.
- **About, Education & Certifications**: Asymmetric bento layout featuring B.E. AI & Data Science metrics, academic background, and Udemy/Coursera certifications.
- **Technical Stack Showcase**: Categorized 16-skill grid (`React`, `Next.js`, `TypeScript`, `Tailwind CSS`, `Redux`, `Node.js`, `Java`, `Socket.IO`, `MySQL`, `MongoDB`, etc.) with an infinite tech marquee.
- **Filterable Projects & Highlights Modal**: Category filters (`All Work`, `Full-Stack & Real-Time`, `Frontend & UI`), 3D card hover spotlight, live deployment badges, an accessible `Key Highlights` modal, and **automatic GitHub repo & live screenshot syncing** (`useGitHubProjects` + Microlink live preview screenshots) so new public GitHub repositories with a live Vercel/homepage URL appear with an auto-captured screenshot without code edits.
- **Experience Timeline**: Scroll-linked progress beam covering Apprenticeship (`thinkbridge`) and Frontend/Web Internships (`Ghackk Technologies`, `AjSpire Private Limited`, `Unified Mentor`), plus an expandable view for earlier 2023–2024 internships.
- **Contact Form & Resume Support**: Direct EmailJS integration with copy-email button, mailto fallback, and `/resume.pdf` download.

---

## 🛠 Tech Stack

- **Core**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS v4, Plus Jakarta Sans & JetBrains Mono
- **Motion & Icons**: Framer Motion, React Icons
- **Contact**: EmailJS (`@emailjs/browser`)

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── hero/           # Hero & interactive HeroWorkbench
│   ├── layout/         # Navbar, CommandPalette, Footer, BackgroundGlow, ScrollProgress, Section, ThemeToggle
│   ├── sections/       # About, Skills, Projects, Experience, Contact
│   └── ui/             # GlassCard
├── context/            # ThemeProvider & theme hooks
├── data/               # profile.ts, experience.ts, projects.ts, skills.ts, contact.ts
├── hooks/              # useActiveSection, useSpotlight, useGitHubProjects
├── lib/                # cn, motion helpers
├── App.tsx
└── main.tsx
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/poojakalukhe2003/Portfolio.git
cd Portfolio
```

2. Install dependencies:

```bash
npm install
```

3. *(Optional)* Configure EmailJS for the contact form by copying `.env.example` to `.env` and filling in your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> If these variables are not set, the contact form falls back to opening the user's default mail client (`mailto:`). When deploying on Vercel, add these same three variables in **Project Settings → Environment Variables**.

4. Run the development server:

```bash
npm run dev
```

---

## 🚀 Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

---

## 👩‍💻 Author

### Pooja Kalukhe

Frontend & Software Developer building clean, responsive, and user-friendly web applications.

- **Portfolio**: https://portfolio-weld-eight-xj9auzjwbi.vercel.app
- **GitHub**: https://github.com/poojakalukhe2003
- **LinkedIn**: https://www.linkedin.com/in/poojakalukhe--08m19ba/
- **Email**: kalukhepooja85@gmail.com
